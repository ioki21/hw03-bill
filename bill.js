// ახალი დავალება
const billText = "87"
const friends = 4;
const wallet = 25;

const bill = Number (billText);
// ნაშთის პოვნა 
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const hasNoLeftover = leftover === 0;
const canCoverShareAndHasLeftover = wallet >= eachShare && leftover > 0;
const tenResult = Number("ten");

console.log({bill,leftover,eachShare,isEvenFriends,hasNoLeftover,canCoverShareAndHasLeftover,tenResult,});


