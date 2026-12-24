#include "veyra/Log.h"
#include <windows.h>
#include <atomic>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <string>
#include <thread>
#include <vector>
namespace fs=std::filesystem;
// Hook: when failMode>0, opens of names ending in failName fail.
std::atomic<int> failMode{0}; std::atomic<int> failLeft{0}; std::atomic<int> attempts{0};
std::wstring failSuffix=L"veyra-qml.log";
extern "C" FILE* test_wfsopen(const wchar_t* p,const wchar_t* m,int sh){
  std::wstring s(p);
  if(failMode.load()&&s.size()>=failSuffix.size()&&s.compare(s.size()-failSuffix.size(),failSuffix.size(),failSuffix)==0){
    ++attempts;
    if(failMode==2||failLeft.fetch_sub(1)>0){SetLastError(ERROR_SHARING_VIOLATION);return nullptr;}
  }
  return _wfsopen(p,m,sh);
}
static std::string slurp(const fs::path& p){std::ifstream f(p,std::ios::binary);return std::string((std::istreambuf_iterator<char>(f)),{});}
static int fails=0;
#define CHECK(c,msg) do{ if(c) std::printf("PASS %s\n",msg); else {std::printf("FAIL %s\n",msg);++fails;} }while(0)
int main(int argc,char**argv){
  int mode=std::atoi(argv[1]); // 1 = recover on normal name after 3 failures, 2 = permanent -> pid fallback
  fs::path dir=fs::temp_directory_path()/("vlt"+std::to_string(mode)); fs::remove_all(dir); fs::create_directories(dir);
  fs::path log=dir/"veyra-qml.log";
  auto& L=veyra::Logger::instance();
  L.setConsoleEnabled(false);
  L.setRotation(0,1024*1024);   // rotate at 1 MB instead of 64 MB (same code path)
  CHECK(L.openFile(log.wstring(),true),"openFile");
  CHECK(L.startAsync(),"startAsync");
  std::string pad(200,'x');
  // arm failure just before the size threshold
  for(int i=0;i<4100;++i) veyra::log::info("pre",std::to_string(i)+" "+pad);
  L.flush();
  failMode=mode; failLeft=3;
  // producer: 1000 lines/s for 6 s; measure call latency on this (producer) thread
  double worstUs=0; auto t0=std::chrono::steady_clock::now();
  FILETIME c,e,k0,u0,k1,u1; GetProcessTimes(GetCurrentProcess(),&c,&e,&k0,&u0);
  for(int i=0;i<6000;++i){
    auto a=std::chrono::steady_clock::now();
    veyra::log::info("run",std::to_string(i));
    double us=std::chrono::duration<double,std::micro>(std::chrono::steady_clock::now()-a).count();
    if(us>worstUs)worstUs=us;
    std::this_thread::sleep_until(t0+std::chrono::milliseconds(i+1));
  }
  GetProcessTimes(GetCurrentProcess(),&c,&e,&k1,&u1);
  auto ft=[](FILETIME f){return (unsigned long long)f.dwHighDateTime<<32|f.dwLowDateTime;};
  double cpuMs=((ft(k1)-ft(k0))+(ft(u1)-ft(u0)))/1e4;
  L.flush();
  int att=attempts.load(); failMode=0;
  for(int i=0;i<10;++i) veyra::log::info("post",std::to_string(i));
  L.flush();
  std::printf("producer worst log call = %.1f us; open attempts on failing name = %d in ~6 s; process CPU = %.0f ms over 6 s\n",worstUs,att,cpuMs);
  for(auto& d:fs::directory_iterator(dir)) std::printf("  file %s %llu bytes\n",d.path().filename().string().c_str(),(unsigned long long)fs::file_size(d.path()));
  CHECK(fs::exists(dir/"veyra-qml.old.log"),"rotation moved first part to .old.log");
  if(mode==0){ std::printf("baseline (no failure)\n"); }
  else if(mode==1){
    std::string s=slurp(log);
    CHECK(s.find("[log] reopened after rotation; attempts=")!=std::string::npos,"WARN 'reopened after rotation' written to veyra-qml.log");
    CHECK(s.find("[post] 9")!=std::string::npos,"logging continues after recovery");
    CHECK(s.find("[run] 5999")!=std::string::npos,"last line of the run present");
    CHECK(att==4,"3 failed + 1 successful reopen attempt (throttled, no busy retry)");
    auto p=s.find("reopened after rotation"); std::printf("  %s\n",s.substr(s.rfind('\n',p)+1,s.find('\n',p)-s.rfind('\n',p)-1).c_str());
    // a second rotation must still work: write enough again
    for(int i=0;i<4500;++i) veyra::log::info("again",std::to_string(i)+" "+pad);
    L.flush();
    std::string s2=slurp(log);
    CHECK(s2.find("[log] rotated reason=size")!=std::string::npos,"next rotation after recovery works");
  } else {
    fs::path pidLog=dir/("veyra-qml-"+std::to_string(GetCurrentProcessId())+".log");
    CHECK(fs::exists(pidLog),"fallback veyra-qml-<pid>.log created");
    std::string s=slurp(pidLog);
    CHECK(s.find("reopened after rotation")!=std::string::npos,"WARN written to fallback file");
    CHECK(s.find("[post] 9")!=std::string::npos,"logging continues in fallback file");
    CHECK(att==4,"exactly 4 attempts on the normal name before fallback");
    auto p=s.find("reopened after rotation"); std::printf("  %s\n",s.substr(s.rfind('\n',p)+1,s.find('\n',p)-s.rfind('\n',p)-1).c_str());
  }
  std::printf(fails?"RESULT FAIL\n":"RESULT PASS\n");
  L.closeFile();
  return fails;
}
