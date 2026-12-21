const path = require('path');

// ===== PATH RESOLVE =====

console.log("===== PATH RESOLVE =====")

// Resolve creates an absolute path.
// It uses the current working directory.

const path1 = path.resolve('folder', 'student.txt');
console.log("1. Resolved path : ", path1);

// Single slash

// Single slash at the beginning means
// root of the current drive on Windows.
// Previous directory names are removed.

const singleSlash = path.resolve('folder', 'subfolder', '/student.txt');
console.log("2. Single slash path : ", singleSlash);

// Double slash

// Double slash at the beginning.
// Windows treats this as a rooted path
// in this incomplete UNC example.

const doubleSlash1 = path.resolve('//folder', 'student.txt');
console.log("3. Double slash path-1 : ", doubleSlash1);

const doubleSlash2 = path.resolve('folder', 'subfolder', '//student.txt');
console.log("4. Double slash path-2 : ", doubleSlash2);

// Multiple leading slashes.

const fourSlash = path.resolve('folder', 'subfolder', '////student.txt');
console.log("5. Four slash path : ", fourSlash);

// Drive path

// Specify drive name manually.
// Previous directory names are removed.

const drivePath = path.resolve('folder', 'subfolder', 'D:/student.txt');
console.log("6. Drive path : ", drivePath);

// ./ means current directory.
// No directory is removed.

const currentPath = path.resolve('folder', 'subfolder', './student.txt');
console.log("7. Current directory path : ", currentPath);

// ../ means move one directory level up.

const parentPath = path.resolve('folder', 'subfolder', '../student.txt');
console.log("8. Parent directory path : ", parentPath);

// Move two directory levels up.

const twoLevelUp = path.resolve('folder', 'subfolder', '../../student.txt');
console.log("9. Two levels up path : ", twoLevelUp);

// UNC path

// A complete UNC path contains:
// Server name + Shared folder + File name.

const uncPath = path.resolve('folder', 'subfolder', '//server/shared/student.txt');
console.log("10. UNC path : ", uncPath);


// ===== PATH NORMALIZE =====

console.log("===== PATH NORMALIZE =====")

// normalize removes unnecessary slashes

const wrongpath1 = '/folder//student';
const cleanpath1 = path.normalize(wrongpath1);
console.log("1. Normal path : ", cleanpath1);

const wrongpath2 = '/folder////student';
const cleanpath2 = path.normalize(wrongpath2);
console.log("2. Multiple slashes : ", cleanpath2);

// // Double slash at the beginning.
// // Windows preserves the leading UNC-style prefix.

const wrongpath3 = '//folder/subfolder/student.txt';
const cleanpath3 = path.normalize(wrongpath3);
console.log("3. Double leading slash : ", cleanpath3);

// // Four slashes at the beginning.
// // Windows normalizes them to one leading slash.

const wrongpath4 = '////folder//student';
const cleanpath4 = path.normalize(wrongpath4);
console.log("4. Four leading slashes : ", cleanpath4);




