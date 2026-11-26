/**
 * Seminar 2.5 Simple Trie

*/
class TrieNode {
    constructor(key) {
        this.key = key;
        this.children = {};
        this.isWord = false;
    }

}


class Trie {
    constructor() {
        this.root = new TrieNode(null);
    }

    insert(word) {
        let current = this.root;

        for (const char of word) {
            if (!current.children[char]) {
                current.children[char] = new TrieNode(char);
            }
            current = current.children[char];
        }

        current.isWord = true;
    }

    hasNode(word) {
        let current = this.root;

        for (const char of word) {
            if (!current.children[char]) {
                return false;
            }
            current = current.children[char];
        }

        return current.isWord;
    }

    getAllNodes() {
        const nodes = [];

        function traverse(node) {
            nodes.push(node);
            for (const child of Object.values(node.children)) {
                traverse(child);
            }
        }

        traverse(this.root);
        return nodes;
    }
}

 module.exports = { Trie };