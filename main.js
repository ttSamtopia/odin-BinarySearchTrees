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

tree.insert(0); // smaller than everything
tree.insert(10000); // larger than everything
tree.insert(6); // in the middle
tree.insert(8); // already there: nothing changes
prettyPrint(tree.root);
console.log(tree.includes(0)); // true
console.log(tree.includes(10000)); // true
console.log(tree.includes(6)); // true

const emptyTree = new Tree([]);
emptyTree.insert(5);
prettyPrint(emptyTree.root);

const deleteTree = new Tree([20, 30, 40, 50, 60, 70, 80]);
deleteTree.deleteItem(20); // leaf
prettyPrint(deleteTree.root);
console.log(deleteTree.includes(20)); // false
deleteTree.deleteItem(30); // only a right child
prettyPrint(deleteTree.root);
console.log(deleteTree.includes(30)); // false
deleteTree.deleteItem(80); // leaf, leaves 70 with only a left child
deleteTree.deleteItem(70); // only a left child
prettyPrint(deleteTree.root);
console.log(deleteTree.includes(70)); // false
deleteTree.deleteItem(999); // missing: nothing changes
prettyPrint(deleteTree.root);

const rootTree = new Tree([20, 30, 40, 50, 60, 70, 80]);
rootTree.deleteItem(50); // the root, with two children
prettyPrint(rootTree.root);
console.log(rootTree.includes(50)); // false
console.log(rootTree.includes(60)); // true

const oneChildRoot = new Tree([1, 2]);
oneChildRoot.deleteItem(1); // the root, with one child
prettyPrint(oneChildRoot.root);
oneChildRoot.deleteItem(2); // the root, as a leaf
console.log(oneChildRoot.root); // null
oneChildRoot.deleteItem(2); // empty tree: nothing happens
console.log(oneChildRoot.root); // null

const logValue = (value) => console.log(value);
const levelTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
levelTree.levelOrderForEach(logValue); // 4 2 6 1 3 5 7
new Tree([]).levelOrderForEach(logValue); // empty tree: nothing
new Tree([9]).levelOrderForEach(logValue); // 9

try {
	levelTree.levelOrderForEach();
} catch (error) {
	console.log(error); // Error: A callback is required
}

console.log("in order");
levelTree.inOrderForEach(logValue);
console.log("pre order");
levelTree.preOrderForEach(logValue);
console.log("post order");
levelTree.postOrderForEach(logValue);

console.log("empty tree");
new Tree([]).inOrderForEach(logValue);
new Tree([]).preOrderForEach(logValue);
new Tree([]).postOrderForEach(logValue);

try {
	levelTree.inOrderForEach();
} catch (error) {
	console.log(error);
}
try {
	levelTree.preOrderForEach();
} catch (error) {
	console.log(error);
}
try {
	levelTree.postOrderForEach();
} catch (error) {
	console.log(error);
}

console.log("----- height -----");
const heightTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
heightTree.insert(8);
prettyPrint(heightTree.root);
console.log(`root 4: got ${heightTree.height(4)}, expected 3`);
console.log(`inner 6: got ${heightTree.height(6)}, expected 2`);
console.log(`inner 2: got ${heightTree.height(2)}, expected 1`);
console.log(`inner 7: got ${heightTree.height(7)}, expected 1`);
console.log(`leaf 1: got ${heightTree.height(1)}, expected 0`);
console.log(`leaf 8: got ${heightTree.height(8)}, expected 0`);
console.log(`missing 99: got ${heightTree.height(99)}, expected undefined`);
console.log(`empty tree: got ${new Tree([]).height(1)}, expected undefined`);

console.log("----- depth -----");
console.log(`root 4: got ${heightTree.depth(4)}, expected 0`);
console.log(`inner 6: got ${heightTree.depth(6)}, expected 1`);
console.log(`inner 7: got ${heightTree.depth(7)}, expected 2`);
console.log(`leaf 1: got ${heightTree.depth(1)}, expected 2`);
console.log(`leaf 8: got ${heightTree.depth(8)}, expected 3`);
console.log(`missing 99: got ${heightTree.depth(99)}, expected undefined`);
console.log(`empty tree: got ${new Tree([]).depth(1)}, expected undefined`);

console.log("----- isBalanced -----");
const treeFrom = (values) => {
	const newTree = new Tree([]);
	for (let i = 0; i < values.length; i++) {
		newTree.insert(values[i]);
	}
	return newTree;
};

console.log(`empty tree: got ${new Tree([]).isBalanced()}, expected true`);
console.log(`one node: got ${new Tree([5]).isBalanced()}, expected true`);

const builtTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
console.log(`freshly built: got ${builtTree.isBalanced()}, expected true`);

const oneLevelOff = treeFrom([2, 1]);
prettyPrint(oneLevelOff.root);
console.log(
	`sides differ by 1: got ${oneLevelOff.isBalanced()}, expected true`,
);

const twoLevelsOff = treeFrom([1, 2, 3]);
prettyPrint(twoLevelsOff.root);
console.log(
	`sides differ by 2: got ${twoLevelsOff.isBalanced()}, expected false`,
);

const deepProblem = treeFrom([50, 30, 70, 20, 80, 10, 90]);
prettyPrint(deepProblem.root);
console.log(
	`root fine, lower node not: got ${deepProblem.isBalanced()}, expected false`,
);

console.log("----- rebalance -----");
const lopsided = treeFrom([1, 2, 3, 4, 5]);
prettyPrint(lopsided.root);
console.log(`before: got ${lopsided.isBalanced()}, expected false`);
lopsided.rebalance();
prettyPrint(lopsided.root);
console.log(`after: got ${lopsided.isBalanced()}, expected true`);
console.log("same values, 1 to 5");
lopsided.inOrderForEach(logValue);

builtTree.rebalance();
console.log(`already balanced: got ${builtTree.isBalanced()}, expected true`);

const nothing = new Tree([]);
nothing.rebalance();
console.log(`empty tree: got ${nothing.root}, expected null`);
