import React, { useState, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import {
    RiCodeSSlashLine,
    RiPlayLine,
    RiUploadCloud2Line,
    RiCheckboxCircleLine,
    RiCloseCircleLine,
    RiTimeLine,
    RiArrowLeftLine,
    RiArrowRightLine,
    RiListCheck2,
    RiTerminalBoxLine,
    RiLoader4Line,
    RiLightbulbLine,
    RiAlertLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './StudentCoding.css';

/* ═══════════════════════════════════════════════════════
   MOCK PROBLEM BANK
═══════════════════════════════════════════════════════ */
const PROBLEMS = [
    {
        id: 1,
        title: 'Two Sum',
        difficulty: 'Easy',
        tags: ['Array', 'Hash Map'],
        description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
        examples: [
            { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explain: 'nums[0]+nums[1] = 2+7 = 9' },
            { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explain: 'nums[1]+nums[2] = 2+4 = 6' },
        ],
        constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', 'Exactly one valid answer exists.'],
        boilerplate: {
            javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your solution here
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) return [map.get(complement), i];
        map.set(nums[i], i);
    }
}

console.log(twoSum([2,7,11,15], 9)); // [0,1]`,
            python: `from typing import List

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, n in enumerate(nums):
            complement = target - n
            if complement in seen:
                return [seen[complement], i]
            seen[n] = i

# Test
sol = Solution()
print(sol.twoSum([2,7,11,15], 9))  # [0, 1]`,
            cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    for (int i = 0; i < nums.size(); i++) {
        int comp = target - nums[i];
        if (mp.count(comp)) return {mp[comp], i};
        mp[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    auto res = twoSum(nums, 9);
    cout << "[" << res[0] << ", " << res[1] << "]" << endl;
}`,
            java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) return new int[]{map.get(comp), i};
            map.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        int[] res = s.twoSum(new int[]{2, 7, 11, 15}, 9);
        System.out.println(Arrays.toString(res)); // [0, 1]
    }
}`,
        },
        mockOutput: { run: '[0, 1]', submit: { passed: 47, total: 47, runtime: '64 ms', memory: '42.3 MB' } },
    },
    {
        id: 2,
        title: 'Reverse String',
        difficulty: 'Easy',
        tags: ['String', 'Two Pointers'],
        description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this **in-place** with O(1) extra memory.`,
        examples: [
            { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]', explain: 'Reversed in place' },
            { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]', explain: 'Reversed in place' },
        ],
        constraints: ['1 ≤ s.length ≤ 10⁵', 's[i] is a printable ASCII character.'],
        boilerplate: {
            javascript: `/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
function reverseString(s) {
    let l = 0, r = s.length - 1;
    while (l < r) {
        [s[l], s[r]] = [s[r], s[l]];
        l++; r--;
    }
}

const s = ["h","e","l","l","o"];
reverseString(s);
console.log(s); // ["o","l","l","e","h"]`,
            python: `from typing import List

class Solution:
    def reverseString(self, s: List[str]) -> None:
        l, r = 0, len(s) - 1
        while l < r:
            s[l], s[r] = s[r], s[l]
            l += 1; r -= 1

s = ["h","e","l","l","o"]
Solution().reverseString(s)
print(s)`,
            cpp: `#include <bits/stdc++.h>
using namespace std;

void reverseString(vector<char>& s) {
    int l = 0, r = s.size() - 1;
    while (l < r) { swap(s[l++], s[r--]); }
}

int main() {
    vector<char> s = {'h','e','l','l','o'};
    reverseString(s);
    for (char c : s) cout << c;
    cout << endl;
}`,
            java: `class Solution {
    public void reverseString(char[] s) {
        int l = 0, r = s.length - 1;
        while (l < r) {
            char tmp = s[l]; s[l] = s[r]; s[r] = tmp;
            l++; r--;
        }
    }
    public static void main(String[] args) {
        char[] s = {'h','e','l','l','o'};
        new Solution().reverseString(s);
        System.out.println(new String(s));
    }
}`,
        },
        mockOutput: { run: '["o","l","l","e","h"]', submit: { passed: 478, total: 478, runtime: '2 ms', memory: '51.2 MB' } },
    },
    {
        id: 3,
        title: 'Valid Parentheses',
        difficulty: 'Medium',
        tags: ['Stack', 'String'],
        description: `Given a string \`s\` containing just the characters \`(\`, \`)\`, \`{\`, \`}\`, \`[\` and \`]\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the **same type** of brackets.
2. Open brackets must be closed in the **correct order**.
3. Every close bracket has a corresponding open bracket of the same type.`,
        examples: [
            { input: 's = "()"', output: 'true', explain: 'Matching pair' },
            { input: 's = "()[]{}"', output: 'true', explain: 'All pairs match' },
            { input: 's = "(]"', output: 'false', explain: 'Mismatched brackets' },
        ],
        constraints: ['1 ≤ s.length ≤ 10⁴', 's consists of parentheses only: ()[]{}'],
        boilerplate: {
            javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (const c of s) {
        if ('({['.includes(c)) { stack.push(c); }
        else if (stack.pop() !== map[c]) return false;
    }
    return stack.length === 0;
}

console.log(isValid("()[]{}"));  // true
console.log(isValid("(]"));      // false`,
            python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for c in s:
            if c in mapping:
                top = stack.pop() if stack else '#'
                if mapping[c] != top:
                    return False
            else:
                stack.append(c)
        return not stack

sol = Solution()
print(sol.isValid("()[]{}"))  # True
print(sol.isValid("(]"))      # False`,
            cpp: `#include <bits/stdc++.h>
using namespace std;

bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c=='(' || c=='{' || c=='[') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c==')' && top!='(') || (c=='}' && top!='{') || (c==']' && top!='[')) return false;
        }
    }
    return st.empty();
}

int main() {
    cout << boolalpha << isValid("()[]{}") << endl; // true
    cout << boolalpha << isValid("(]") << endl;     // false
}`,
            java: `import java.util.*;

class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c=='(' || c=='{' || c=='[') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c==')' && top!='(') || (c=='}' && top!='{') || (c==']' && top!='[')) return false;
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        System.out.println(s.isValid("()[]{}"));  // true
        System.out.println(s.isValid("(]"));       // false
    }
}`,
        },
        mockOutput: { run: 'true\nfalse', submit: { passed: 91, total: 94, runtime: '0 ms', memory: '40.8 MB' } },
    },
    {
        id: 4,
        title: 'Fibonacci Number',
        difficulty: 'Easy',
        tags: ['Math', 'Recursion', 'Dynamic Programming'],
        description: `The **Fibonacci numbers**, commonly denoted \`F(n)\`, form a sequence where each number is the sum of the two preceding ones, starting from \`0\` and \`1\`.

That is: \`F(0) = 0\`, \`F(1) = 1\`, \`F(n) = F(n-1) + F(n-2)\` for \`n > 1\`.

Given \`n\`, calculate \`F(n)\`.`,
        examples: [
            { input: 'n = 4', output: '3', explain: 'F(4) = F(3)+F(2) = 2+1 = 3' },
            { input: 'n = 10', output: '55', explain: 'F(10) = 55' },
        ],
        constraints: ['0 ≤ n ≤ 30'],
        boilerplate: {
            javascript: `/**
 * @param {number} n
 * @return {number}
 */
function fib(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
    return b;
}

console.log(fib(4));  // 3
console.log(fib(10)); // 55`,
            python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1: return n
        a, b = 0, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return b

sol = Solution()
print(sol.fib(4))   # 3
print(sol.fib(10))  # 55`,
            cpp: `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) { int c = a+b; a = b; b = c; }
    return b;
}

int main() {
    cout << fib(4)  << endl; // 3
    cout << fib(10) << endl; // 55
}`,
            java: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) { int c = a+b; a = b; b = c; }
        return b;
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        System.out.println(s.fib(4));  // 3
        System.out.println(s.fib(10)); // 55
    }
}`,
        },
        mockOutput: { run: '3\n55', submit: { passed: 30, total: 30, runtime: '0 ms', memory: '40.2 MB' } },
    },
    {
        id: 5,
        title: 'Binary Search',
        difficulty: 'Medium',
        tags: ['Array', 'Binary Search'],
        description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, return its index. Otherwise, return \`-1\`.

You must write an algorithm with **O(log n)** runtime complexity.`,
        examples: [
            { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explain: '9 exists at index 4' },
            { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explain: '2 does not exist' },
        ],
        constraints: ['1 ≤ nums.length ≤ 10⁴', '-10⁴ < nums[i], target < 10⁴', 'All integers are unique and sorted ascending.'],
        boilerplate: {
            javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
    let lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] === target) return mid;
        nums[mid] < target ? lo = mid + 1 : hi = mid - 1;
    }
    return -1;
}

console.log(search([-1,0,3,5,9,12], 9));  // 4
console.log(search([-1,0,3,5,9,12], 2));  // -1`,
            python: `from typing import List

class Solution:
    def search(self, nums: List[int], target: int) -> int:
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target: return mid
            elif nums[mid] < target: lo = mid + 1
            else: hi = mid - 1
        return -1

sol = Solution()
print(sol.search([-1,0,3,5,9,12], 9))  # 4`,
            cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        (nums[mid] < target) ? lo = mid+1 : hi = mid-1;
    }
    return -1;
}

int main() {
    vector<int> nums = {-1,0,3,5,9,12};
    cout << search(nums, 9) << endl; // 4
    cout << search(nums, 2) << endl; // -1
}`,
            java: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[] nums = {-1,0,3,5,9,12};
        System.out.println(s.search(nums, 9));  // 4
        System.out.println(s.search(nums, 2));  // -1
    }
}`,
        },
        mockOutput: { run: '4\n-1', submit: { passed: 46, total: 46, runtime: '0 ms', memory: '42.1 MB' } },
    },
    {
        id: 6,
        title: 'Merge Intervals',
        difficulty: 'Hard',
        tags: ['Array', 'Sorting', 'Greedy'],
        description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals and return an array of the **non-overlapping intervals** that cover all the intervals in the input.`,
        examples: [
            { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explain: '[1,3] and [2,6] overlap → merge to [1,6]' },
            { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]', explain: '[1,4] and [4,5] share endpoint 4 → merge to [1,5]' },
        ],
        constraints: ['1 ≤ intervals.length ≤ 10⁴', 'intervals[i].length == 2', '0 ≤ start_i ≤ end_i ≤ 10⁴'],
        boilerplate: {
            javascript: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);
    const res = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const last = res[res.length - 1];
        if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
        else res.push(intervals[i]);
    }
    return res;
}

console.log(JSON.stringify(merge([[1,3],[2,6],[8,10],[15,18]])));`,
            python: `from typing import List

class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])
        res = [intervals[0]]
        for start, end in intervals[1:]:
            if start <= res[-1][1]:
                res[-1][1] = max(res[-1][1], end)
            else:
                res.append([start, end])
        return res

sol = Solution()
print(sol.merge([[1,3],[2,6],[8,10],[15,18]]))`,
            cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res = {intervals[0]};
    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= res.back()[1])
            res.back()[1] = max(res.back()[1], intervals[i][1]);
        else res.push_back(intervals[i]);
    }
    return res;
}

int main() {
    vector<vector<int>> iv = {{1,3},{2,6},{8,10},{15,18}};
    auto res = merge(iv);
    for (auto& r : res) cout << "[" << r[0] << "," << r[1] << "] ";
}`,
            java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a,b) -> a[0]-b[0]);
        List<int[]> res = new ArrayList<>();
        res.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] last = res.get(res.size()-1);
            if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
            else res.add(intervals[i]);
        }
        return res.toArray(new int[0][]);
    }
}`,
        },
        mockOutput: { run: '[[1,6],[8,10],[15,18]]', submit: { passed: 166, total: 170, runtime: '3 ms', memory: '44.8 MB' } },
    },
];

const LANGUAGES = [
    { id: 'javascript', label: 'JavaScript', monacoLang: 'javascript' },
    { id: 'python', label: 'Python', monacoLang: 'python' },
    { id: 'cpp', label: 'C++', monacoLang: 'cpp' },
    { id: 'java', label: 'Java', monacoLang: 'java' },
];

const DIFF_CONFIG = {
    Easy: { cls: 'diff--easy', label: 'Easy' },
    Medium: { cls: 'diff--medium', label: 'Medium' },
    Hard: { cls: 'diff--hard', label: 'Hard' },
};

/* ═══════════════════════════════════════════════════════
   DifficultyBadge
═══════════════════════════════════════════════════════ */
function DiffBadge({ level }) {
    const cfg = DIFF_CONFIG[level] || {};
    return <span className={`diff-badge ${cfg.cls}`}>{cfg.label}</span>;
}

/* ═══════════════════════════════════════════════════════
   ProblemPanel
═══════════════════════════════════════════════════════ */
function ProblemPanel({ problem, detailTab, setDetailTab }) {
    return (
        <div className="cp-problem-panel">
            {/* Header */}
            <div className="cp-problem-header">
                <h2 className="cp-problem-title">{problem.title}</h2>
                <div className="cp-problem-meta">
                    <DiffBadge level={problem.difficulty} />
                    {problem.tags.map(t => (
                        <span key={t} className="cp-tag">{t}</span>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="cp-detail-tabs">
                {['Description', 'Examples', 'Constraints'].map(tab => (
                    <button
                        key={tab}
                        className={`cp-detail-tab ${detailTab === tab ? 'cp-detail-tab--active' : ''}`}
                        onClick={() => setDetailTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="cp-detail-body">
                {detailTab === 'Description' && (
                    <div className="cp-description">
                        {problem.description.split('\n').map((line, i) => {
                            if (!line.trim()) return <br key={i} />;
                            // Inline code and bold rendering
                            const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
                            return (
                                <p key={i}>
                                    {parts.map((p, j) => {
                                        if (p.startsWith('`') && p.endsWith('`'))
                                            return <code key={j} className="cp-inline-code">{p.slice(1, -1)}</code>;
                                        if (p.startsWith('**') && p.endsWith('**'))
                                            return <strong key={j}>{p.slice(2, -2)}</strong>;
                                        return p;
                                    })}
                                </p>
                            );
                        })}
                    </div>
                )}

                {detailTab === 'Examples' && (
                    <div className="cp-examples">
                        {problem.examples.map((ex, i) => (
                            <div key={i} className="cp-example">
                                <p className="cp-ex-label">Example {i + 1}</p>
                                <div className="cp-ex-io">
                                    <div className="cp-ex-block">
                                        <span className="cp-ex-key">Input</span>
                                        <code className="cp-ex-val">{ex.input}</code>
                                    </div>
                                    <div className="cp-ex-block">
                                        <span className="cp-ex-key">Output</span>
                                        <code className="cp-ex-val">{ex.output}</code>
                                    </div>
                                    {ex.explain && (
                                        <div className="cp-ex-block cp-ex-exp">
                                            <span className="cp-ex-key">Explanation</span>
                                            <span className="cp-ex-val">{ex.explain}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {detailTab === 'Constraints' && (
                    <ul className="cp-constraints">
                        {problem.constraints.map((c, i) => (
                            <li key={i}><code className="cp-inline-code">{c}</code></li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Console Panel
═══════════════════════════════════════════════════════ */
function ConsolePanel({ status, output, customInput, setCustomInput }) {
    return (
        <div className="cp-console">
            <div className="cp-console-header">
                <RiTerminalBoxLine />
                <span>Console</span>
                {status && (
                    <span className={`cp-status-pill ${status === 'running' ? 'cp-status--running' :
                            status === 'success' ? 'cp-status--success' :
                                status === 'error' ? 'cp-status--error' :
                                    status === 'accepted' ? 'cp-status--accepted' : ''
                        }`}>
                        {status === 'running' && <><RiLoader4Line className="cp-spin" /> Running…</>}
                        {status === 'success' && <><RiCheckboxCircleLine /> Output Ready</>}
                        {status === 'error' && <><RiCloseCircleLine /> Error</>}
                        {status === 'accepted' && <><RiCheckboxCircleLine /> Accepted</>}
                    </span>
                )}
            </div>

            <div className="cp-console-body">
                <div className="cp-input-section">
                    <label className="cp-label">Custom Input</label>
                    <textarea
                        className="cp-custom-input"
                        placeholder="Enter custom input (optional)…"
                        value={customInput}
                        onChange={e => setCustomInput(e.target.value)}
                        rows={3}
                    />
                </div>
                <div className="cp-output-section">
                    <label className="cp-label">Output</label>
                    {output
                        ? <pre className={`cp-output ${output.isError ? 'cp-output--error' : ''}`}>{output.text}</pre>
                        : <div className="cp-output-empty"><RiTerminalBoxLine /> Run your code to see output</div>
                    }
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Submission Result Modal
═══════════════════════════════════════════════════════ */
function SubmitResult({ result, problem, onClose }) {
    if (!result) return null;
    const passed = result.passed === result.total;
    const pct = Math.round((result.passed / result.total) * 100);
    return (
        <div className="cp-modal-backdrop" onClick={onClose}>
            <div className="cp-modal" onClick={e => e.stopPropagation()}>
                <div className={`cp-modal-icon ${passed ? 'cp-modal-icon--ok' : 'cp-modal-icon--fail'}`}>
                    {passed ? <RiCheckboxCircleLine /> : <RiAlertLine />}
                </div>
                <h3 className="cp-modal-title">{passed ? '✅ Accepted' : '⚠️ Partially Accepted'}</h3>
                <p className="cp-modal-sub">{problem.title}</p>
                <div className="cp-modal-stats">
                    <div className="cp-mstat">
                        <span className="cp-mstat-val">{result.passed}/{result.total}</span>
                        <span className="cp-mstat-lbl">Test Cases</span>
                    </div>
                    <div className="cp-mstat">
                        <span className="cp-mstat-val">{pct}%</span>
                        <span className="cp-mstat-lbl">Pass Rate</span>
                    </div>
                    <div className="cp-mstat">
                        <span className="cp-mstat-val">{result.runtime}</span>
                        <span className="cp-mstat-lbl">Runtime</span>
                    </div>
                    <div className="cp-mstat">
                        <span className="cp-mstat-val">{result.memory}</span>
                        <span className="cp-mstat-lbl">Memory</span>
                    </div>
                </div>
                <button className="cp-modal-close" onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
export default function StudentCoding() {
    const [selectedProblem, setSelectedProblem] = useState(PROBLEMS[0]);
    const [lang, setLang] = useState('javascript');
    const [code, setCode] = useState(PROBLEMS[0].boilerplate.javascript);
    const [detailTab, setDetailTab] = useState('Description');
    const [customInput, setInput] = useState('');
    const [status, setStatus] = useState(null);
    const [output, setOutput] = useState(null);
    const [submitRes, setSubmitRes] = useState(null);
    const [sidebarOpen, setSidebar] = useState(false);

    /* ── Select problem ── */
    const selectProblem = useCallback((p) => {
        setSelectedProblem(p);
        setCode(p.boilerplate[lang] || p.boilerplate.javascript);
        setDetailTab('Description');
        setStatus(null);
        setOutput(null);
        setSidebar(false);
    }, [lang]);

    /* ── Change language ── */
    const changeLang = (newLang) => {
        setLang(newLang);
        setCode(selectedProblem.boilerplate[newLang] || '');
    };

    /* ── Navigate problems ── */
    const idx = PROBLEMS.findIndex(p => p.id === selectedProblem.id);
    const goPrev = () => idx > 0 && selectProblem(PROBLEMS[idx - 1]);
    const goNext = () => idx < PROBLEMS.length - 1 && selectProblem(PROBLEMS[idx + 1]);

    /* ── Mock Run ── */
    const handleRun = () => {
        setStatus('running');
        setOutput(null);
        setTimeout(() => {
            setStatus('success');
            setOutput({ text: selectedProblem.mockOutput.run, isError: false });
        }, 1500);
    };

    /* ── Mock Submit ── */
    const handleSubmit = () => {
        setStatus('running');
        setOutput(null);
        setTimeout(() => {
            const res = selectedProblem.mockOutput.submit;
            setStatus(res.passed === res.total ? 'accepted' : 'error');
            setOutput({ text: `Test cases: ${res.passed}/${res.total} passed\nRuntime: ${res.runtime} | Memory: ${res.memory}`, isError: false });
            setSubmitRes(res);
        }, 2000);
    };

    return (
        <DashboardLayout>
            <div className="cp-page">

                {/* ── Top bar ── */}
                <div className="cp-topbar">
                    <button className="cp-sidebar-toggle" onClick={() => setSidebar(o => !o)}>
                        <RiListCheck2 /> Problems
                    </button>
                    <div className="cp-topbar-nav">
                        <button className="cp-nav-btn" onClick={goPrev} disabled={idx === 0}><RiArrowLeftLine /></button>
                        <span className="cp-nav-info">{idx + 1} / {PROBLEMS.length}</span>
                        <button className="cp-nav-btn" onClick={goNext} disabled={idx === PROBLEMS.length - 1}><RiArrowRightLine /></button>
                    </div>
                    <div className="cp-lang-select-wrap">
                        {LANGUAGES.map(l => (
                            <button
                                key={l.id}
                                className={`cp-lang-btn ${lang === l.id ? 'cp-lang-btn--active' : ''}`}
                                onClick={() => changeLang(l.id)}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>
                    <div className="cp-action-btns">
                        <button className="cp-run-btn" onClick={handleRun} disabled={status === 'running'}>
                            {status === 'running' ? <RiLoader4Line className="cp-spin" /> : <RiPlayLine />}
                            Run
                        </button>
                        <button className="cp-submit-btn" onClick={handleSubmit} disabled={status === 'running'}>
                            <RiUploadCloud2Line /> Submit
                        </button>
                    </div>
                </div>

                {/* ── Main split layout ── */}
                <div className="cp-split">

                    {/* Problem list sidebar (mobile overlay) */}
                    {sidebarOpen && (
                        <>
                            <div className="cp-sidebar-backdrop" onClick={() => setSidebar(false)} />
                            <div className="cp-problem-list-overlay">
                                <p className="cp-list-title"><RiListCheck2 /> Problem List</p>
                                {PROBLEMS.map(p => (
                                    <button
                                        key={p.id}
                                        className={`cp-list-item ${p.id === selectedProblem.id ? 'cp-list-item--active' : ''}`}
                                        onClick={() => selectProblem(p)}
                                    >
                                        <span className="cp-list-num">{p.id}.</span>
                                        <span className="cp-list-name">{p.title}</span>
                                        <DiffBadge level={p.difficulty} />
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    {/* Desktop problem list */}
                    <div className="cp-problem-list">
                        <p className="cp-list-title"><RiCodeSSlashLine /> Problems</p>
                        {PROBLEMS.map(p => (
                            <button
                                key={p.id}
                                className={`cp-list-item ${p.id === selectedProblem.id ? 'cp-list-item--active' : ''}`}
                                onClick={() => selectProblem(p)}
                            >
                                <span className="cp-list-num">{p.id}.</span>
                                <span className="cp-list-name">{p.title}</span>
                                <DiffBadge level={p.difficulty} />
                            </button>
                        ))}
                    </div>

                    {/* Problem description */}
                    <ProblemPanel
                        problem={selectedProblem}
                        detailTab={detailTab}
                        setDetailTab={setDetailTab}
                    />

                    {/* Editor + console */}
                    <div className="cp-editor-col">
                        <div className="cp-editor-wrap">
                            <Editor
                                height="100%"
                                language={LANGUAGES.find(l => l.id === lang)?.monacoLang || 'javascript'}
                                value={code}
                                onChange={v => setCode(v || '')}
                                theme="vs-dark"
                                options={{
                                    fontSize: 13,
                                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                                    minimap: { enabled: false },
                                    scrollBeyondLastLine: false,
                                    wordWrap: 'on',
                                    lineNumbers: 'on',
                                    renderLineHighlight: 'all',
                                    tabSize: 4,
                                    padding: { top: 12, bottom: 12 },
                                }}
                            />
                        </div>
                        <ConsolePanel
                            status={status}
                            output={output}
                            customInput={customInput}
                            setCustomInput={setInput}
                        />
                    </div>
                </div>

                {/* Submit result modal */}
                {submitRes && (
                    <SubmitResult
                        result={submitRes}
                        problem={selectedProblem}
                        onClose={() => setSubmitRes(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
