function recursive()
{
    console.log('hello');
    setTimeout(recursive, 1000);
}
setTimeout(recursive, 1000);
