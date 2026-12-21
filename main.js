import { Node } from "./node.js";
import { Tree } from "./tree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
	if (node === null || node === undefined) {
		return;
	}

	prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
	console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
	prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

console.log(new Node(1));
console.log(new Tree([1, 2, 3]));
