/* Idea notes for the Italian Game: why each move is played and what the opponent is up to.
   Keys are the moves so far. The first sentence is what the player sees while playing; the rest shows in the lesson and explorer.
   build-course.js adds the master and Chess.com numbers after each note. */
module.exports = {
  "e4": "Take the centre with the e-pawn. It gives your queen and your f1 bishop room to move and claims space.",
  "e4 e5": "Black copies you and claims the centre too. Neither side has attacked anything yet, so the fight will be over d4 and d5.",
  "e4 e5 Nf3": "Develop with a threat: the knight attacks the e5 pawn, so Black has to do something about it.",
  "e4 e5 Nf3 Nc6": "Black defends e5 and develops a piece. This is the position the Italian, the Ruy Lopez and the Scotch all start from.",
  "e4 e5 Nf3 Nc6 Bc4": "Aim the bishop at f7, Black's weakest square. At the start only the king defends f7, so most of your attacking ideas point there. The bishop also clears the way for castling.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5": "Black copies you and aims a bishop at f2. This is the Giuoco Piano, Italian for the quiet game. Both sides develop calmly and fight for the centre with pawn moves.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6": "Black attacks your e4 pawn instead of copying you. This is the Two Knights Defence. It leads to sharper play, so you need a clear plan against it.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3": "Play c3 to prepare d4. With a pawn on c3 you can answer ...exd4 with cxd4 and keep a big pawn centre. It also takes the b4 square away from Black's pieces.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6": "Black develops and puts pressure on e4. Do not worry about the pawn. Your plan is d4, which opens the centre while your pieces are ready to use it.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6": "Black plays the solid ...d6, which guards e5 and frees the c8 bishop. It is a quiet choice, and it gives you time to play d4 on your terms.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4": "Strike with d4 now. Open the centre before Black has castled, and make Black decide how to meet the threat to the bishop on c5.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4": "Black takes the pawn. You can retake on d4 or play the sharper e5, which gains a tempo by hitting the knight.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5": "Push e5 to attack the knight. Black has to move it, so you gain time and space. The pawn on e5 cramps Black, but it can become a target, so keep developing quickly.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5": "Black hits back with ...d5, attacking your bishop and challenging your e5 pawn at once. This is the critical moment of the line, and you need an exact answer.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5": "Move the bishop to b5. It pins the knight on c6 to the king along the open diagonal, so Black cannot simply ignore it, and it keeps the bishop active.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4": "Black puts the knight on e4. It is a strong central square and the knight eyes f2. Your job now is to rebuild your centre and chase it away.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4": "Retake on d4 with the c-pawn. It rebuilds your pawn centre and attacks the bishop on c5, so Black has to answer a threat.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4": "Play d4 now. Black has not finished developing, and if Black takes you recapture with the c-pawn and keep a big centre.",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4": "Retake with the c-pawn so your pawn centre stays big. It also attacks the bishop on c5, so Black has to move it.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4": "Hit the centre at once. Black's pieces are not ready yet, and opening the centre favours the side that is better developed.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4": "Black takes the pawn. Instead of recapturing, you can gain time by pushing e5, which attacks the knight.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5": "Push e5 and attack the knight. It has to move, so you gain time. The cost is that the e5 pawn needs support later, so develop quickly.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5": "Black plays ...d5, hitting your bishop and challenging the e5 pawn. This is Black's best way of fighting for the centre.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5": "Retreat with Bb5, pinning the knight on c6 against the king. It keeps the bishop active instead of losing time on a worse square.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4": "Black plays ...Ne4. The knight is well placed in the centre, but it can become a target, so you take the d4 pawn back with your knight.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4 Nxd4": "Win the pawn back with the knight. It lands on a strong central square, and now your bishop and your knight both press on the c6 knight.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bc5": "Black develops the bishop to c5 and hits your knight on d4. Make sure your knight is protected before you do anything else.",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bc5 Be3": "Defend the knight and develop the bishop in one move. If Black trades on d4, you recapture with the bishop and keep a healthy position."
};
