console.log('Program Started');
const promise = new Promise(() => {
    setTimeout(() => {
        console.log('Program Complete');
    }, 3000);
});

console.log(promise, '\nProgram in progress...');