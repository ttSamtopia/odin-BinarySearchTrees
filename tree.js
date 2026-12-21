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

	#buildTree(array) {
		const sorted = array.slice().sort((a, b) => a - b);
		const unique = sorted.filter((value, index) => value !== sorted[index - 1]);
		return this.#buildRange(unique, 0, unique.length - 1);
	}

	#buildRange(array, start, end) {
		if (start > end) return null;

		let mid = Math.floor(start + (end - start) / 2);
		let root = new Node(array[mid]);

		root.left = this.#buildRange(array, start, mid-1);
		root.right = this.#buildRange(array, mid+1, end);

		return root;	}
}
