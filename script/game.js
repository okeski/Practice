      //Set up canvas//
      let canvas = document.getElementById('canvas'); 
      let ctx = canvas.getContext('2d');
      
      //Get width and Height from canvas//
      const width = canvas.width;
      const height = canvas.height;

      // Creating the block width and height//
      let blockSize = 10;
      const widthInBlocks = width/blockSize;
      const heightInBlocks = height/blockSize;

      //Set up score//
      let score = 0;

      // Creating the Border//
      let drawBorder = function (){
        ctx.fillStyle = 'Pink';
        ctx.fillRect(0, 0, width, blockSize);
        ctx.fillRect(0, 0, blockSize, height);
        ctx.fillRect(width-blockSize, 0, blockSize, height);
        ctx.fillRect(0, height-blockSize, width, blockSize);
      }

       // Drawing the score function//
      let drawScore = function(){
        ctx.font = '20px Courier';
        ctx.fillStyle = 'blue';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('Score: ' + score, blockSize, blockSize);
      };

      // Game over function//
      let gameOver = function(){
        clearInterval(intervalId);
        ctx.font = '40px Courier';
        ctx.fillStyle = 'Red';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Game Over!', width/2, height/2);
      }

      //creating the circle function//
      const circle = function(x, y, radius, fillCircle){
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI*2, false);
        if(fillCircle){
          ctx.fill()
        }else{
          ctx.stroke();
        }
      }

      //Creating the block constructor//
       let Block = function(col, row){
        this.col = col;
        this.row = row;
      };

      // Adding draw square method//
      Block.prototype.drawSquare = function(color){
        var x = this.col*blockSize;
        var y = this.row*blockSize;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, blockSize, blockSize);
      }

      // Adding draw circle method// 
      Block.prototype.drawCircle = function(color){
        var centerX = this.col*blockSize + blockSize/2;
        var centerY = this.row*blockSize + blockSize/2;
        ctx.fillStyle = color;
        circle(centerX, centerY, blockSize/2, true);
      }

      //Adding the equal method//
      Block.prototype.equal = function(otherBlock){
        return this.col === otherBlock.col && this.row === otherBlock.row;
      }

      // Creating the snake constructor//
      let Snake = function(){
        this.segments = [
          new Block(7, 5),
          new Block(6, 5),
          new Block(5, 5)
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
      }

      // Draw a square for each segment of snake body//

      /*
      Snake.prototype.draw = function(){
        for(i=0; i<this.segments.length; i++){
          this.segments[i].drawSquare(green);
        }
      }
      */

      Snake.prototype.draw = function(){
        this.segments[0].drawSquare('LimeGreen');
        let isEvenSegment = false;

        for(i=1; i<this.segments.length; i++){
          if(isEvenSegment){
            this.segments[i].drawSquare('blue');
          }else {
            this.segments[i].drawSquare('Yellow');
          }

          isEvenSegment = !isEvenSegment; // Next segment will be odd
        }
      };

       // Moving the Snake//
      Snake.prototype.move = function(){
        let head = this.segments[0];
        let newHead;

        this.direction = this.nextDirection;

        if(this.direction === 'right'){
          newHead = new Block(head.col + 1, head.row);
        }else if(this.direction === 'down'){
          newHead = new Block(head.col, head.row + 1);
        }else if(this.direction === 'left'){
          newHead = new Block(head.col - 1, head.row);
        } else if(this.direction === 'up'){
          newHead = new Block(head.col, head.row - 1);
        }

        if(this.checkCollision(newHead)){
          gameOver();
          return;
        }

        this.segments.unshift(newHead); // adds new head to snake//

        if(newHead.equal(apple.position)){
          score++;
          apple.move();
        }else{
          this.segments.pop(); //Removes the tail from the snake//
        }
      }



      // Writing the apple constructor and drawing it//
      let Apple = function(){
        this.position = new Block(10, 10);
      }

      Apple.prototype.draw = function(){
        this.position.drawCircle('LimeGreen');
      }

      //Moving the apple//
      Apple.prototype.move = function(){
        let randomCol = Math.floor(Math.random() * (widthInBlocks - 2)) + 1;
        let randomRow = Math.floor(Math.random() *(heightInBlocks - 2)) + 1;
        this.position = new Block(randomCol, randomRow);
      }


      

      

      

      

      //Check if snake's new head has collided with wall or itself//
      Snake.prototype.checkCollision = function(head){
        let leftCollision = (head.col === 0);
        let topCollision = (head.row === 0);
        let rightCollision = (head.col === widthInBlocks - 1);
        let bottomCollision = (head.row === heightInBlocks - 1);

        let wallCollision = leftCollision || topCollision || rightCollision || bottomCollision;

        let selfCollision = false;

        for(i=0; i<this.segments.length; i++){
          if(head.equal(this.segments[i])){
            selfCollision = true;
          }
        }
        return wallCollision || selfCollision;
      };

      //Set snake's next direction based on keyboard//
      Snake.prototype.setDirection = function(newDirection){
        if(this.direction === 'up' && newDirection === 'down'){
          return;
        }else if (this.direction === 'right' && newDirection === 'left'){
          return;
        }else if (this.direction === 'down' && newDirection === 'up'){
          return;
        }else if(this.direction === 'left' && newDirection === 'right'){
          return;
        }

        this.nextDirection = newDirection;
      }

      //Convert keycodes to direction//
      let directions = {
        37: 'left',
        38: 'up',
        39: 'right',
        40: 'down'
      };

      //Adding keydown handler for directions//
      document.body.addEventListener('keydown',(event)=>{
        let newDirection = directions[event.keyCode];
        if(newDirection !== undefined){
          snake.setDirection(newDirection);
        }
      });

      //Create the snake and apple objects//
      let snake = new Snake();
      let apple = new Apple();

      //Pass to setInterval//
      let intervalId = setInterval(()=>{
        ctx.clearRect(0, 0, width, height);
        drawBorder();
        drawScore();
        snake.draw();
        snake.move();
        apple.draw();
        
      }, 100)

