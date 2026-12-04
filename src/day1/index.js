import { convertInputFileToArray } from "../utils/utils.js";

const containerIds = convertInputFileToArray("src/day1/input.txt");

let containerIdsWithCounts = {}
containerIds.forEach(id => {
  if(containerIdsWithCounts[id]){
    containerIdsWithCounts[id]++;
  }else{
    containerIdsWithCounts[id] = 1;
  }
});

export const task1 = () => {

  let mostCommonIds = Object.entries(containerIdsWithCounts).
    sort((a,b) => b[1] - a[1]).slice(0,3);

  const idSum = mostCommonIds
    .map(([id]) => parseInt(id))
    .reduce((total, id) => total * id, 1);
  return `ID Sum = ${idSum}`;
}

export const task2 = () => {
  let leastCommonIds = Object.entries(containerIdsWithCounts).
  sort((a,b) => a[1] - b[1]).slice(0,3);

  const idSum = leastCommonIds
    .map(([id]) => parseInt(id))
    .reduce((total, id) => total * id, 1);
  return `ID Sum = ${idSum}`;
}