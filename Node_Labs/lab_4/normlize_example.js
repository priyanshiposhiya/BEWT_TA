const path = require('path')
// empty and dot
console.log("path 1 : ", path.normalize(''));
console.log("path 2 : ", path.normalize('.'));

// duplicate slashes
console.log("path 3 : ", path.normalize('folder//file.txt'));
console.log("path 4 : ", path.normalize('a//b///c'));
console.log("path 5 : ", path.normalize('//file.txt'));
console.log("path 6 : ", path.normalize('////file.txt'));

// remove . and resolve ..
console.log("path 7 : ", path.normalize('./file.txt'));
console.log("path 8 : ", path.normalize('/a/./b'));
console.log("path 9 : ", path.normalize('/foo/bar/../baz'));

// trailing slash is kept
console.log("path 10 : ", path.normalize('/a/b/'));
console.log("path 11 : ", path.normalize('./a/b/'));

// relative path keeps extra ..
console.log("path 12 : ", path.normalize('a/..'));
console.log("path 13 : ", path.normalize('../../a'));
console.log("path 14 : ", path.normalize('a/../..'));
console.log("path 15 : ", path.normalize('a/../../b'));

// absolute path drops extra ..
console.log("path 16 : ", path.normalize('/..'));
console.log("path 17 : ", path.normalize('/a/../../b'));

// backslash (normal character on Linux/Mac, separator on Windows)
console.log("path 18 : ", path.normalize('/..//n//\\user/b\\j////u'));
console.log("path 18 : ", path.posix.normalize('/..//n//\\user/b\\j////u'));