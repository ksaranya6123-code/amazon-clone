const xhp = new XMLHttpRequest();
xhp.addEventListener('load',() => {
  console.log(xhp.response);
});
xhp.open('GET','https://supersimplebackend.dev/hello');
xhp.send();