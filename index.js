const arr1 = [1, 2, 3, 4, 5, 2, 3, 4];

function containsElement(arr, el) {
  console.log('containsElement:', arr.includes(el));
}
containsElement(arr1, 3);

function firstIndexOf(arr, el) {
  console.log('firstIndexOf:', arr.indexOf(el));
}
firstIndexOf(arr1, 2);

function uniqueElements(arr) {
  const result = [];
  arr.forEach(el => {
    if (!result.includes(el)) result.push(el);
  });
  console.log('uniqueElements:', result);
}
uniqueElements(arr1);

function startsWithLetter(arr, letter) {
  const result = [];
  arr.forEach(el => {
    if (typeof el === 'string' && el[0] === letter) result.push(el);
  });
  console.log('startsWithLetter:', result);
}
startsWithLetter(['Anna','Oleg','Alex','Ivan'], 'A');

function allSatisfy(arr, fn) {
  let res = true;
  arr.forEach(el => { if (!fn(el)) res = false });
  console.log('allSatisfy:', res);
}
allSatisfy([2,4,6], n => n % 2 === 0);

function minPositive(arr) {
  let min = null;
  arr.forEach(el => { if (el > 0 && (min === null || el < min)) min = el });
  console.log('minPositive:', min);
}
minPositive([-5,3,7,0,2]);

function greaterThan(arr, value) {
  const result = [];
  arr.forEach(el => { if (el > value) result.push(el) });
  console.log('greaterThan:', result);
}
greaterThan([1,5,3,7,2], 4);

function allIndexesOf(arr, el) {
  const indexes = [];
  arr.forEach((item,i) => { if(item === el) indexes.push(i) });
  console.log('allIndexesOf:', indexes);
}
allIndexesOf(arr1, 2);

function allUnique(arr) {
  const set = [];
  let unique = true;
  arr.forEach(el => { if(set.includes(el)) unique = false; set.push(el) });
  console.log('allUnique:', unique);
}
allUnique([1,2,3,4]);

function anySatisfy(arr, fn) {
  let res = false;
  arr.forEach(el => { if(fn(el)) res = true });
  console.log('anySatisfy:', res);
}
anySatisfy([1,2,3,4], n => n > 3);
