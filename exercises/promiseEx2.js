console.log("Program started")

const promise1 = new Promise( (resolve) =>
{
    setTimeout(resolve, 3000, "Step 1 complete");
}
)

console.log(promise1);
console.log("Program in progress")

promise1.then((value) =>
{
    console.log(value);
    return new Promise(() =>
    {
        setTimeout(() => 
        {
            console.log("Step 2 complete");
        }, 3000)
    })
}).catch(() =>
{
    console.log("Error occured")
})
