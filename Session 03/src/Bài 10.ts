let sentence: string = "Xin chào thế giới táo chuối cam bí ngô dưa chuột";

function hasUniqueChars(word: string): boolean {
    let charSet = new Set();
    for (let char of word) {
        if (charSet.has(char)) {
            return false;
        }
        charSet.add(char);
    }
    return true;
}

function findLongestUniqueWord(sentence: string): string {
    const words = sentence.split(" ");
    let longestWord = "";

    for (let word of words) {
        if (hasUniqueChars(word) && word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return longestWord;
}

let result = findLongestUniqueWord(sentence);
console.log(`Từ dài nhất không có ký tự trùng nhau là: "${result}"`);
