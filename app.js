// 1. Lowercase Name
function lowerCaseName(name) {
    return name.toLowerCase();
}

// 2. Uppercase Shouting
function shout(str) {
    return str.toUpperCase();
}

// 3. Count Characters
function countChars(str) {
    return str.length;
}

// 4. First Character
function firstChar(str) {
    return str.charAt(0);
}

// 5. Last Character
function lastChar(str) {
    return str.charAt(str.length - 1);
}

// 6. Find Position of Word "apple"
function findApple(sentence) {
    return sentence.indexOf("apple");
}

// 7. Extract First Word
function firstWord(sentence) {
    let spaceIndex = sentence.indexOf(" ");
    return sentence.slice(0, spaceIndex);
}

// 8. Replace a Word (bad → good)
function replaceBad(str) {
    return str.replace("bad", "good");
}

// 9. Replace All Vowels
function replaceVowels(str) {
    return str.replaceAll(/[aeiou]/gi, "*");
}

// 10. Split Sentence into Words
function splitWords(sentence) {
    return sentence.split(" ");
}

// 11. Capitalize First Letter
function capFirst(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// 12. Find Second Word
function secondWord(sentence) {
    let w = sentence.split(" ");
    return w[1];
}

// 13. Censor a Word (dumb)
function censorDumb(str) {
    return str.replaceAll("dumb", "****");
}

// 14. Count Words
function wordCount(sentence) {
    return sentence.split(" ").length;
}

// 15. Check if Word Exists
function hasWord(sentence, word) {
    return sentence.indexOf(word) !== -1;
}

// 16. Extract Domain from Email
function getDomain(email) {
    let i = email.indexOf("@");
    return email.slice(i + 1);
}

// 17. Reverse Words in Sentence
function reverseSentence(sentence) {
    return sentence.split(" ").reverse().join(" ");
}

// 18. Check Palindrome
function isPalindrome(word) {
    let w = word.toLowerCase();
    let r = w.split("").reverse().join("");
    return w === r;
}

// 19. Count Vowels
function countVowels(str) {
    let c = 0;
    let v = "aeiou";
    for (let i = 0; i < str.length; i++) {
        if (v.includes(str.charAt(i).toLowerCase())) {
            c++;
        }
    }
    return c;
}

// 20. Alternate Case
function altCase(str) {
    let out = "";
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) out += str[i].toUpperCase();
        else out += str[i].toLowerCase();
    }
    return out;
}

// 21. Title Case Sentence
function titleCase(sentence) {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = capFirst(words[i]);
    }
    return words.join(" ");
}

// 22. Remove Duplicate Words
function removeDup(sentence) {
    let w = sentence.split(" ");
    let out = [];
    for (let word of w) {
        if (!out.includes(word.toLowerCase())) {
            out.push(word.toLowerCase());
        }
    }
    return out.join(" ");
}

// 23. Mask Email (j***@example.com)
function maskEmail(email) {
    let i = email.indexOf("@");
    return email[0] + "***" + email.slice(i);
}

// 24. Most Frequent Word
function mostFreq(paragraph) {
    let w = paragraph.toLowerCase().split(" ");
    let obj = {};
    let maxWord = "";
    let maxCount = 0;

    for (let word of w) {
        obj[word] = (obj[word] || 0) + 1;
        if (obj[word] > maxCount) {
            maxCount = obj[word];
            maxWord = word;
        }
    }
    return maxWord;
}

// 25. Abbreviate Full Name
function abbr(name) {
    let parts = name.split(" ");
    let out = "";
    for (let p of parts) {
        out += p.charAt(0).toUpperCase() + ".";
    }
    return out;
}

// 26. Check Anagram
function isAnagram(a, b) {
    let s1 = a.toLowerCase().split("").sort().join("");
    let s2 = b.toLowerCase().split("").sort().join("");
    return s1 === s2;
}

// 27. Find All Word Positions
function allPositions(str, word) {
    let arr = str.toLowerCase().split(" ");
    let out = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === word.toLowerCase()) {
            out.push(i);
        }
    }
    return out;
}

// 28. Reverse Each Word
function reverseEach(sentence) {
    let w = sentence.split(" ");
    for (let i = 0; i < w.length; i++) {
        w[i] = w[i].split("").reverse().join("");
    }
    return w.join(" ");
}

// 29. Smart Word Wrap
function wrap(sentence, limit) {
    let words = sentence.split(" ");
    let line = "";
    let out = "";

    for (let w of words) {
        if ((line + w).length > limit) {
            out += line.trim() + "\n";
            line = "";
        }
        line += w + " ";
    }
    out += line.trim();
    return out;
}

// 30. Find Longest Word
function longest(sentence) {
    let w = sentence.split(" ");
    let longest = "";
    for (let word of w) {
        if (word.length > longest.length) longest = word;
    }
    return longest;
}

// 31. Censor Multiple Bad Words
function censorList(text, badWords) {
    for (let b of badWords) {
        text = text.replaceAll(b, "***");
    }
    return text;
}

// 32. Detect Repeated Characters
function repeatedChars(str) {
    let count = {};
    let out = [];

    for (let ch of str) {
        count[ch] = (count[ch] || 0) + 1;
    }
    for (let c in count) {
        if (count[c] > 1) out.push(c);
    }
    return out;
}

// 33. Compress Repeating Characters
function compress(str) {
    let out = "";
    let c = 1;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i+1]) {
            c++;
        } else {
            out += str[i] + c;
            c = 1;
        }
    }
    return out;
}

// 34. Password Strength
function strongPass(pass) {
    let hasNum = /\d/.test(pass);
    let hasUp = /[A-Z]/.test(pass);
    let hasLow = /[a-z]/.test(pass);
    return pass.length >= 8 && hasNum && hasUp && hasLow;
}

// 35. Extract Hashtags
function getTags(post) {
    let words = post.split(" ");
    let tags = [];
    for (let w of words) {
        if (w.startsWith("#")) tags.push(w);
    }
    return tags;
}
