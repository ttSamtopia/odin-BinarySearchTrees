import { Tree } from "./tree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
	if (node === null || node === undefined) {
		return;
	}

	prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
	console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
	prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const input = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(input);
prettyPrint(tree.root);
console.log(input);

console.log(new Tree([]).root);
console.log(new Tree([5]).root);
console.log(new Tree([2, 2, 2]).root);

console.log(tree.includes(8)); // root: true
console.log(tree.includes(3)); // leaf: true
console.log(tree.includes(4)); // in between: true
console.log(tree.includes(100)); // missing: false
console.log(new Tree([]).includes(1)); // empty tree: false
