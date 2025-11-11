let x,y,d;
let offSet = 0;
let numCircles = 10;
let spacing, offSetAmount;
let colorPalette = ['#43ABE5','#4245E3','#42DDE3','#885EE6', '#8DAAE3', '#42E35B', '#42E3C8', '#43E693', '#39E67D', '#3AE845'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
 x = width/2;
 y = height/2;
 
 d = width;
 spacing = d/numCircles;
 offSetAmount = spacing;
  
  
}

function draw() {
background(225);

d = width;
offSet = 0;
spacing = d/numCircles;
offSetAmount = spacing;

for (let i = 0; 1 < numCircles; i++)
{
  
  fill(colorPalette[i]);
  ellipse(x + offSet, y, d);
  d = d -spacing;

  offSet += offSetAmount;

  if(offSet > spacing || offSet < -spacing)

    {

      offSetAmount = offSetAmount * -1;

    }


}

}
