const path = require('path');

console.log("current folder (cwd) : ", process.cwd());
console.log("");

// no argument / empty -> gives cwd
console.log("path 1 : ", path.resolve());
console.log("path 2 : ", path.resolve(''));
console.log("path 3 : ", path.resolve('a', '', 'b'));

// relative paths -> cwd is added in front
console.log("path 4 : ", path.resolve('file.txt'));
console.log("path 5 : ", path.resolve('a', 'b', 'c'));
console.log("path 6 : ", path.resolve('.'));
console.log("path 7 : ", path.resolve('..'));
console.log("path 8 : ", path.resolve('../x'));

// absolute first, relative after
console.log("path 9 : ", path.resolve('/foo/bar', './baz'));

// absolute path in the middle -> everything before it is ignored
console.log("path 10 : ", path.resolve('/a', 'b', '/c', 'd'));
console.log("path 11 : ", path.resolve('abc', '/file.txt'));
console.log("path 12 : ", path.resolve('/uploads', '/etc/passwd'));

// trailing slash is removed
console.log("path 13 : ", path.resolve('/foo/bar/'));
console.log("path 14 : ", path.resolve('a/b/../c/'));

// .. going above root
console.log("path 15 : ", path.resolve('/foo/../..'));

// leading double slash
console.log("path 16 : ", path.resolve('//file.txt'));
console.log("path 17 : ", path.resolve('abc', '//file.txt'));

console.log(path.resolve('//folder1','/subfolder','file.txt'))


