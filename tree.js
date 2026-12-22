import { Node } from "./node.js";

export class Tree {
	constructor(array) {
		this.root = this.#buildTree(array);
	}

	includes(value) {
		return this.#findNode(value) !== null;
	}

	insert(value) {
		let previous = null;
		let current = this.root;
		let direction = null;

		while (current !== null) {
			if (current.data === value) return;
			direction = value < current.data ? "left" : "right";
			previous = current;
			current = current[direction];
		}

		const newNode = new Node(value);
		if (previous === null) {
			this.root = newNode;
		} else {
			previous[direction] = newNode;
		}
	}

	deleteItem(value) {
		this.root = this.#deleteNode(this.root, value);
	}

	levelOrderForEach(callback) {
		this.#checkCallback(callback);
		if (this.root === null) return;

		const queue = [this.root];
		let head = 0;
		while (head < queue.length) {
			const node = queue[head];
			callback(node.data);
			if (node.left !== null) queue.push(node.left);
			if (node.right !== null) queue.push(node.right);
			head++;
		}
	}

	inOrderForEach(callback) {
		this.#checkCallback(callback);
		this.#inOrder(this.root, callback);
	}

	preOrderForEach(callback) {
		this.#checkCallback(callback);
		this.#preOrder(this.root, callback);
	}

	postOrderForEach(callback) {
		this.#checkCallback(callback);
		this.#postOrder(this.root, callback);
	}

	height(value) {
		const node = this.#findNode(value);
		if (node === null) return undefined;
		return this.#heightOf(node);
	}

	depth(value) {
		let count = 0;
		let current = this.root;
		while (current !== null) {
			if (value === current.data) {
				return count;
			}
			current = value < current.data ? current.left : current.right;
			count++;
		}
		return undefined;
	}

	isBalanced() {
		return this.#isBalancedAt(this.root);
	}

	rebalance() {
		const values = [];
		this.inOrderForEach((value) => values.push(value));
		this.root = this.#buildTree(values);
	}

	#findNode(value) {
		let current = this.root;
		while (current !== null) {
			if (value === current.data) return current;
			current = value < current.data ? current.left : current.right;
		}
		return null;
	}

	#heightOf(node) {
		let leftHeight = 0;
		let rightHeight = 0;
		if (node.left === null && node.right === null) {
			return 0;
		} else {
			if (node.left !== null) {
				leftHeight = this.#heightOf(node.left) + 1;
			}
			if (node.right !== null) {
				rightHeight = this.#heightOf(node.right) + 1;
			}
		}

		return leftHeight > rightHeight ? leftHeight : rightHeight;
	}

	#isBalancedAt(node) {
		let leftHeight = 0;
		let rightHeight = 0;
		if (node === null) return true;

		if (node.left !== null) {
			leftHeight = this.#heightOf(node.left) + 1;
		}
		if (node.right !== null) {
			rightHeight = this.#heightOf(node.right) + 1;
		}

		if (leftHeight - rightHeight >= 2 || rightHeight - leftHeight >= 2) {
			return false;
		}

		if (!this.#isBalancedAt(node.left)) {
			return false;
		}
		if (!this.#isBalancedAt(node.right)) {
			return false;
		}
		return true;
	}

	#checkCallback(callback) {
		if (typeof callback !== "function") {
			throw new Error("A callback is required");
		}
	}

	#inOrder(node, callback) {
		if (node === null) return;

		this.#inOrder(node.left, callback);
		callback(node.data);
		this.#inOrder(node.right, callback);
	}

	#preOrder(node, callback) {
		if (node === null) return;

		callback(node.data);
		this.#preOrder(node.left, callback);
		this.#preOrder(node.right, callback);
	}

	#postOrder(node, callback) {
		if (node === null) return;

		this.#postOrder(node.left, callback);
		this.#postOrder(node.right, callback);
		callback(node.data);
	}

	#buildTree(array) {
		const sorted = array.slice().sort((a, b) => a - b);
		const unique = sorted.filter(
			(value, index) => value !== sorted[index - 1],
		);
		return this.#buildRange(unique, 0, unique.length - 1);
	}

	#buildRange(array, start, end) {
		if (start > end) return null;

		let mid = Math.floor(start + (end - start) / 2);
		let root = new Node(array[mid]);

		root.left = this.#buildRange(array, start, mid - 1);
		root.right = this.#buildRange(array, mid + 1, end);

		return root;
	}

	#deleteNode(node, value) {
		if (node === null) return null;

		if (value < node.data) {
			node.left = this.#deleteNode(node.left, value);
		} else if (value > node.data) {
			node.right = this.#deleteNode(node.right, value);
		} else {
			if (node.left === null) return node.right;
			if (node.right === null) return node.left;

			let current = node.right;
			while (current !== null && current.left !== null) {
				current = current.left;
			}
			node.data = current.data;
			node.right = this.#deleteNode(node.right, node.data);
		}

		return node;
	}
}
