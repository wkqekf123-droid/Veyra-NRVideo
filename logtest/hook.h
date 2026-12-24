#pragma once
#include <stdio.h>
#ifdef __cplusplus
extern "C"
#endif
FILE* test_wfsopen(const wchar_t*, const wchar_t*, int);
#define _wfsopen test_wfsopen
