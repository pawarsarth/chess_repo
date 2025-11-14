import { Chess } from "chess.js";
import type WebSocket from "ws";

export class Game
{
      public player1:WebSocket;
      public player2:WebSocket;
      public board:Chess;
      private startTime: Date;


      constructor(palyer1:WebSocket,plar2:WebSocket)
      {
          this.player1=palyer1;
          this.player2=plar2;
          this.board=new Chess()
          this.startTime=new Date();

          this.player1.send(JSON.stringify({
            type:"gameinit",
            payload:{
              color:"white"
            }
          }))

           this.player2.send(JSON.stringify({
                  type:"gameinit",
                  payload:{
                    color:"black"
                  }
            }))
          
      }

      makeMove(socket:WebSocket,move:{
        from:string,
        to:string
      })
      {
        try
        {
          this.board.move(move)

          if(this.board.isGameOver())
          {
            this.player1.send(JSON.stringify({
                  type:"game_over",
                  payload:{
                    winner:this.board.turn()==="w"?"black":"white"
                  }
            }))

                 this.player2.send(JSON.stringify({
                  type:"game_over",
                  payload:{
                    winner:this.board.turn()==="b"?"black":"white"
                  }
            }))

            return;
          }
          if(this.board.move.length%2==0)
          {
            this.player2.emit(JSON.stringify({
              type:"move",
              paylaod:move
            }))
          }
          else
          {
            this.player2.emit(JSON.stringify({
              type:"move",
              payload:move 
            }))
          }
        }
        catch(e)
        {
          console.log(e)
          return ;
        }
      }

}