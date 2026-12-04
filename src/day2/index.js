import {convertInputFileToString} from "../utils/utils.js";

const program = convertInputFileToString("src/day2/input.txt");
const programAsArray = program.split('');

const waypointPattern = "roygbv";

const executeProgram = (instructionArray) => {
  let currentWaypoint = "r" // always starts at r
  let distance = 0;
  for(let instruction of instructionArray){
    if(instruction === currentWaypoint) {
      distance += 6;

    }else{
      waypointPattern.split('').forEach((waypoint, patternIndex) => {
        if(waypoint === instruction) {
          //invert positivity on whatever we get
          const rawDistance = -(waypointPattern.indexOf(currentWaypoint) - patternIndex);
          // If we get a negative distance, we need to add 6 to it to get the correct
          // number in the circular pattern
          distance += rawDistance < 0 ? rawDistance + 6 : rawDistance;
        }
      });
    }
    // move current waypoint for next loop
    currentWaypoint = instruction;
  }
  return distance;
}
export const task1 = () => {
  const distance = executeProgram(programAsArray);
  return `Distance ${distance}`;
}

export const task2 = () => {

  // lazy cheat - moving r to the end makes it the "furthest" for the sake of sorting
  // it's not a "distance of 6" in this case but that doesn't matter to sort
  const adjustedWaypointPattern = "oygbvr";

  programAsArray.sort((a, b) => {
    const indexOfA = adjustedWaypointPattern.indexOf(a);
    const indexOfB = adjustedWaypointPattern.indexOf(b);
    return indexOfB - indexOfA;
  });

  const distance = executeProgram(programAsArray);

  return `Distance ${distance}`;
}