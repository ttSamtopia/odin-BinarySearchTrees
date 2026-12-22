import { Tree } from "./tree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
	if (node === null || node === undefined) {
		return;
	}

	prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
	console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
	prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const logValue = (value) => console.log(value);

const randomArray = (size) => {
	const array = [];
	for (let i = 0; i < size; i++) {
		array.push(Math.floor(Math.random() * 100));
	}
	return array;
};

const printAll = (tree) => {
	console.log("level order");
	tree.levelOrderForEach(logValue);
	console.log("pre order");
	tree.preOrderForEach(logValue);
	console.log("post order");
	tree.postOrderForEach(logValue);
	console.log("in order");
	tree.inOrderForEach(logValue);
};

const tree = new Tree(randomArray(20));
console.log(`balanced: ${tree.isBalanced()}`);
prettyPrint(tree.root);
printAll(tree);

for (let value = 101; value <= 105; value++) {
	tree.insert(value);
}
console.log(`balanced after adding 101 to 105: ${tree.isBalanced()}`);
prettyPrint(tree.root);

tree.rebalance();
console.log(`balanced after rebalance: ${tree.isBalanced()}`);
prettyPrint(tree.root);
printAll(tree);
