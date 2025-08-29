# Baseball Simulator

A web-based baseball game simulator built with Next.js and React.

## Running the Site

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

## Project Video
[https://drive.google.com/file/d/1rD2SSb6DPZjhOOZ-k13foyf9ozEkBBMk/view?usp=drive_link]

## Features
- Team setup with player statistics
- Realistic baseball simulation
- Responsive design
- Baseball-themed color palette

## Explanation of calculations
AVG is batting average. It is a percentage of how many at bats they get a hit. OBP is on base percentage. It is percentage of hits + walks / at bats. SLG is bases / at bats.

So pretend someone gets a walk, a double, and an out. Out of 3 at bats, they got 1 hit so their AVG is 0.33. They walked and hit twice, so their OBP is 0.66. They got 2 bases out of 3 at bats, so their slugging is 0.66.

## Note
Walk is pretty much treated as a single, so to baseball enthusiasts, it is mistakingly considered an at-bat, and also advances all runners regardless of if a base is empty. 