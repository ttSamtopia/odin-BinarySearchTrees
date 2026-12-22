import { Node } from "./node.js";

export class Tree {
	constructor(array) {
		this.root = this.#buildTree(array);
	}

	includes(value) {
		let current = this.root;
		while (current !== null) {
			if (value === current.data) return true;
			current = value < current.data ? current.left : current.right;
		}
		return false;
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
		if (typeof callback !== "function") {
			throw new Error("A callback is required");
		}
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
