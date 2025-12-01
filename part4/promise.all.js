const data = {
    file1: "content of file1",
    file2: "content of file2",
    file3: "content of file3",
}



// (arr of Promise) => Promise
// it is not sequential
// because promises start evaluating the moment they are created, even before calling the this function
function all(arr) {
    // using the accumulator idiom
    return helper(arr, [])
    function helper(arr, acc) {
        return new Promise(executorFunction)
        function executorFunction(resolve, reject) {
            if (isEmpty(arr)) {
                resolve(acc)
            } else {
                let [first, ...rest] = arr
                first.then((response) => {
                    acc.push(response)
                    resolve(helper(rest, acc))
                }).catch((err) => {
                    reject(err)
                })
            }
        }
    }
}
let promiseArray = [
    fetchContent("file1"),
    fetchContent("file2"),
    fetchContent("file3")
]

all(promiseArray)
    .then(printLines)
    .catch(err => console.log(err))



// helpers
function isEmpty(arr) {
    return arr.length === 0
}

function fetchContent(URL) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (data[URL] === undefined) {  // data[URL] not same as data.URL
                reject(`${URL}: 404 not found`)
            } else {
                resolve(data[URL])
            }
        }, 100)
    })
}

function printLines(lines) {
    lines.forEach(line => console.log(line))
}
