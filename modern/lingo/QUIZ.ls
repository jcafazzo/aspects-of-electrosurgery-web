-- ===== member 2 [script] name='' spec=0001
on mouseUp
  play done
end

-- ===== member 3 [script] name='' spec=0003
on startMovie
  
  global gscore, gcount, gnumberlist,gduplicate
  startTimer
  -- this movie will append certain information into the accompanying ¬
file 'quizrecord.aes'; this includes the question numbers, the ¬
responses and the amount of time spent in each question, the final score¬
 and the total amount of time spend in the quiz movie 
  appendFile "quiz", RETURN, NumToChar(10)
  set gscore=0
  set gcount=0
  set gnumberlist=[]
  set gduplicate=0
  
  put "0" into member "scorefield"
  
  --change cursor to pointed finger when over the forward, backward or ¬
exit buttons
  set the cursor of sprite 15 to [the number of member "pointer", the number of member "pointer mask"]
  set the cursor of sprite 17 to [the number of member "pointer", the number of member "pointer mask"]
  set the cursor of sprite 16 to [the number of member "pointer", the number of member "pointer mask"]
  
  
end




on appendFile newText, variable1, variable2
  --  global gAppendObject, gNameOfUser
  --  if objectP(gAppendObject) then gAppendObject(mdispose)
  --  put FileIO(mNew, "append", the pathname&"quizrecord.aes") ¬
--  into gAppendObject
  --  gAppendObject(mWriteString, newText&variable1&variable2)
  --  gAppendObject(mDispose)
end appendFile


on stopMovie
  put the timer/60 into vtime
  appendFile vtime, RETURN, NumToChar(10)
  if objectP(gReadObject) then gReadObject(mDispose)
  puppetSprite 1, FALSE
end



on ran
  global granum, gnumberlist, gduplicate
  -- randomly pick a number from one to twenty-one
  put random(21) into granum
  -- if this number has been picked before (as indicated ¬
by its presence in gnumberlist) then set the flag gduplicate ¬
to one
  repeat with x in gnumberlist 
    if granum = x then 
      set gduplicate=1
      exit repeat
    else
      set gduplicate=0
    end if 
  end repeat
end 



on checkSprites3
  
  -- checkSprite3 and checkSprite6 are used for questions 3 and 6;¬
if one of the  moveable sprites is intersecting one of the¬
 boxes then it should just pop right into place; if one of the moveable sprites is overlapping two of the boxes and one of the ¬
boxes is already filled then it should pop into the empty box
  
  
  if (sprite 6 intersects sprite 9) and not(sprite 7 intersects ¬
sprite 9) and not(sprite 8 intersects sprite 9) then
    set the loc of sprite 6 to point(509, 73)
    updateStage
  else if (sprite 6 intersects sprite 10) and not(sprite 7 intersects sprite 10) and not(sprite 8 intersects sprite 10) then 
    set the loc of sprite 6 to point(509, 172)
    updateStage
  else if (sprite 6 intersects sprite 11) and not(sprite 7 intersects sprite 11) and not(sprite 8 intersects sprite 11)   then
    set the loc of sprite 6 to point(509,271)
    updateStage
  end if
  
  if (sprite 7 intersects sprite 9) and not(sprite 6 intersects sprite 9) and not(sprite 8 intersects sprite 9) then
    set the loc of sprite 7 to point(509, 73)
    updateStage
  else if (sprite 7 intersects sprite 10) and not(sprite 6 intersects sprite 10) and not(sprite 8 intersects sprite 10) then 
    set the loc of sprite 7 to point(509, 172)
    updateStage
  else if (sprite 7 intersects sprite 11) and not(sprite 6 intersects sprite 11) and not(sprite 8 intersects sprite 11) then
    set the loc of sprite 7 to point(509,271)
    updateStage
  end if
  
  if (sprite 8 intersects sprite 9) and not(sprite 6 intersects sprite 9) and not(sprite 7 intersects sprite 9)  then
    set the loc of sprite 8 to point(509, 73)
    updateStage
  else if (sprite 8 intersects sprite 10) and not(sprite 6 intersects sprite 10) and not(sprite 7 intersects sprite 10) then 
    set the loc of sprite 8 to point(509, 172)
    updateStage
  else if (sprite 8 intersects sprite 11) and not(sprite 6 intersects sprite 11) and not(sprite 7 intersects sprite 11) then
    set the loc of sprite 8 to point(509,271)
    updateStage
  end if
  
  
end on checkSprites3









on checkSprites6
  
  -- checkSprite3 and checkSprite6 are used for questions 3 and 6;¬
if one of the  moveable sprites is intersecting one of the¬
 boxes then it should just pop right into place; if one of the moveable sprites is overlapping two of the boxes and one of the ¬
boxes is already filled then it should pop into the empty box
  
  
  
  
  if (sprite 9 intersects sprite 12) and not(sprite 10 intersects sprite 12) and not(sprite 11 intersects sprite 12) then
    set the loc of sprite 9 to point(507, 73)
    updateStage
  else if (sprite 9 intersects sprite 13) and not(sprite 10 intersects sprite 13) and not(sprite 11 intersects sprite 13) then 
    set the loc of sprite 9 to point(507, 172)
    updateStage
  else if (sprite 9 intersects sprite 14) and not(sprite 10 intersects sprite 14) and not(sprite 11 intersects sprite 14) then
    set the loc of sprite 9 to point(507,271)
    updateStage
  end if
  
  if (sprite 10 intersects sprite 12) and not(sprite 9 intersects sprite 12) and not(sprite 11 intersects sprite 12) then
    set the loc of sprite 10 to point(507, 73)
    updateStage
  else if (sprite 10 intersects sprite 13) and not(sprite 9 intersects sprite 13) and not(sprite 11 intersects sprite 13) then 
    set the loc of sprite 10 to point(507, 172)
    updateStage
  else if (sprite 10 intersects sprite 14) and not(sprite 9 intersects sprite 14) and not(sprite 11 intersects sprite 14) then
    set the loc of sprite 10 to point(507,271)
    updateStage
  end if
  
  if (sprite 11 intersects sprite 12) and not(sprite 9 intersects sprite 12) and not(sprite 10 intersects sprite 12) then
    set the loc of sprite 11 to point(507, 73)
    updateStage
  else if (sprite 11 intersects sprite 13) and not(sprite 9 intersects sprite 13) and not(sprite 10 intersects sprite 13) then 
    set the loc of sprite 11 to point(507, 172)
    updateStage
  else if (sprite 11 intersects sprite 14) and not(sprite 9 intersects sprite 14) and not(sprite 10 intersects sprite 14) then
    set the loc of sprite 11 to point(507,271)
    updateStage
  end if
  
  
end on checkSprites6

-- ===== member 4 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 8, TRUE
  -- this is the incorrect answer so put an x in the box
  set the member of sprite 8 = the number of member "crossmrkgreen"
  set gchoice = "a"
  go to marker(2)
end

-- ===== member 5 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 9, TRUE
  -- this is the incorrect answer so put an x in the box
  set the member of sprite 9 = the number of member "crossmrkgreen"
  set gchoice = "b"
  go to marker(2)
end

-- ===== member 6 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "c"
  -- this is the correct answer so go to the next marker, the 'correct'¬
frame
  go to marker(1)
end

-- ===== member 8 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  
  -- gcount keeps track of how many questions have been asked
  set gcount=gcount + 1
  put string(gcount)&"." into member "QuestionNumber"
  
  
end

-- ===== member 9 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q21", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
  -- increment the score counter because the user got the correct ¬
answer
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 10 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q21",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 11 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  puppetSprite 6, TRUE
  puppetSprite 7, TRUE
  puppetSprite 8, TRUE
  set the moveableSprite of sprite 6 to TRUE
  set the moveableSprite of sprite 7 to TRUE
  set the moveableSprite of sprite 8 to TRUE
  set the mouseUpScript = "checkSprites3"
  
end




on exitFrame
  global gchoice
  
  -- if the sprites are in the correct boxes then go to 'correct' frame
  if (sprite 6 within sprite 11) and (sprite 7 within sprite 9) and (sprite 8 within sprite 10) and the mouseUp then 
    set gchoice = "correct"
    set the mouseUpScript to empty
    put the timer into var
    repeat while the timer < var +20
      nothing 
    end repeat
    
    go to marker(1)
    -- otherwise, if the sprites are not in the correct boxes but all ¬
the boxes are filled then go to the 'incorrect' frame
  else if ((sprite 6 within sprite 9) or(sprite 6 within sprite 10) or (sprite 6 within sprite 11)) and ((sprite 7 within sprite 9) or (sprite 7 within sprite 10) or (sprite 7 within sprite 11)) and ((sprite 8 within sprite 9) or (sprite 8 within sprite 10) or (sprite 8 within sprite 11)) and the mouseUp then 
    puppetSprite 6, FALSE
    puppetSprite 7, FALSE
    puppetSprite 8, FALSE
    set gchoice = "incorrect"
    -- very important to set mouseUpScript to empty so that it does not interfere with other mouse actions
    set the mouseUpScript to empty
    put the timer into var
    repeat while the timer < var +20
      nothing 
    end repeat
    go to marker (2)
  else  
    go to the frame
  end if
  
end

-- ===== member 12 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "b"
  -- the user has chosen the correct answer so go¬
 to the 'correct' frame
  go to marker(1)
end

-- ===== member 13 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "d"
  -- the user has chosen the correct answer so¬
 go to the 'correct' frame
  go to marker(1)
end

-- ===== member 14 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 9, TRUE
  -- the user has chosen an incorrect answer so put an x in the ¬
box and go to the 'incorrect' frame
  set the member of sprite 9 = the number of member "crossmrkgreen"
  set gchoice = "a"
  go to marker(2)
end

-- ===== member 15 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 10, TRUE
  -- this is the incorrect answer so put an x in the box and go to ¬
the 'incorrect' frame
  set the member of sprite 10 = the number of member "crossmrkgreen"
  set gchoice = "b"
  go to marker(2)
end

-- ===== member 16 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 11, TRUE
  -- this is the incorrect answer so put an x in the box and go to ¬
the 'incorrect' frame
  set the member of sprite 11 = the number of member "crossmrkgreen"
  set gchoice = "c"
  go to marker(2)
end

-- ===== member 17 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "a"
  -- this is the correct answer so go to the 'correct' frame
  go to marker(1)
end

-- ===== member 18 [script] name='' spec=0001
on exitFrame
  pause
end

-- ===== member 19 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  
  set gcount=gcount + 1
  put string(gcount)&"." into member "QuestionNumber"
  
    
end




on exitFrame
  pause
end

-- ===== member 20 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  puppetSprite 9, TRUE
  puppetSprite 10, TRUE
  puppetSprite 11, TRUE
  set the moveableSprite of sprite 9 to TRUE
  set the moveableSprite of sprite 10 to TRUE
  set the moveableSprite of sprite 11 to TRUE
  
  
end




on exitFrame
  set the mouseUpScript = "checkSprites6"
  global gchoice
  -- if the sprites are in the correct boxes then go to 'correct' frame
  if (sprite 9 within sprite 13) and (sprite 10 within sprite 14) and (sprite 11 within sprite 12) and the mouseUp then 
    set gchoice = "correct"
    set the mouseUpScript to empty
    put the timer into var
    repeat while the timer < var +20
      nothing 
    end repeat
    go to marker(1)
    -- otherwise, if the sprites are not in the correct boxes but all ¬
the boxes are filled then go to the 'incorrect' frame
  else if ((sprite 9 within sprite 12) or(sprite 9 within sprite 13) or (sprite 9 within sprite 14)) and ((sprite 10 within sprite 12) or (sprite 10 within sprite 13) or (sprite 10 within sprite 14)) and ((sprite 11 within sprite 12) or (sprite 11 within sprite 13) or (sprite 11 within sprite 14)) and the mouseUp then 
    puppetSprite 9, FALSE
    puppetSprite 10, FALSE
    puppetSprite 11, FALSE
    set gchoice = "incorrect"
    -- very important to set mouseUpScript to empty so that it does not interfere with other mouse actions
    set the mouseUpScript to empty
    put the timer into var
    repeat while the timer < var +20
      nothing 
    end repeat
    go to marker (2)
  else
    go to the frame
  end if
  
end

-- ===== member 21 [script] name='' spec=0001
on mouseDown
  puppetSprite 15, TRUE
  set the castNum of sprite 15 to the number of member "exitdown"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to the number of member "exitup"
  updateStage
  puppetSprite 15, FALSE
  puppetSound 0
end



on mouseUp
  go to "end"
end

-- ===== member 23 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 12, TRUE
  -- this is the incorrect answer so put an x in the box and go to ¬
the 'incorrect' frame
  set the member of sprite 12 = the number of member "crossmrkgreen"
  set gchoice = "d"
  go to marker(2)
end

-- ===== member 24 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 10, True
  -- this is the incorrect answer so put an x in the box and go ¬
to the 'incorrect' frame
  set the member of sprite 10 = the number of member "crossmrkgreen"
  updateStage
  set gchoice = "c"
  go to marker(2)
end

-- ===== member 25 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  
  set gcount=gcount + 1
  put string(gcount)&"." into member "QuestionNumber"
  
    
end

-- ===== member 26 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 8, True
  -- this is the incorrect answer so put an x in the box and go ¬
to the 'incorrect' frame
  set the member of sprite 8 = the number of member "crossmrkblue"
  updateStage
  set gchoice = "false"
  go to marker(2)
end

-- ===== member 27 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "False"
  -- this is the correct answer so go to the 'correct' frame
  go to marker(1)
end

-- ===== member 28 [script] name='' spec=0001
on mouseUp
  global gchoice
  puppetSprite 7, True
  -- this is the incorrect answer so put an x in the box and go ¬
to the 'incorrect' frame
  set the member of sprite 7 = the number of member "crossmrkblue"
  updateStage
  set gchoice = "true"
  go to marker(2)
end

-- ===== member 29 [script] name='' spec=0001
on exitFrame
  go to (the frame - 1)
end

-- ===== member 30 [script] name='' spec=0001
on mouseUp
  global gchoice
  set gchoice = "True"
  -- this is the correct answer so go to the 'correct' frame
  go to marker(1)
end

-- ===== member 31 [script] name='' spec=0001
on mouseDown
  puppetSprite 17, TRUE
  set the castNum of sprite 17 to the number of member "butrgfl1"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 17 to the number of member "butrgfl"
  updateStage
  puppetSprite 17, FALSE
  puppetSound 0
end 







on mouseUp
  global gcount,gduplicate,gnumberlist, granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  
  -- if gcount=10 then there have already been 10 questions asked¬
so go to the results screen; if you want more than 10 questions ¬
asked then change to: if gcount = whatever max number of questions ¬
you want; remember to change the 10 graphic in the results frame and ¬
add to the code in script 67 to accomodate the additional digits¬
 - it's fairly understandable
  if gcount=10 then 
    go to "results"
  else
    -- run handler 'ran' to randomly pick a number; if duplicate¬
equals one then the number has been picked before so continue ¬
running 'ran' until a unique number has been chosen
    ran
    repeat while gduplicate =1
      ran
    end repeat
    append gnumberlist, granum
    -- go to the frame of the question number chosen
    go to "Q"&granum
    
  end if
  
  
end

-- ===== member 32 [script] name='' spec=0001
on mouseDown
  puppetSprite 17, TRUE
  set the castNum of sprite 17 to the number of member "butrgfl1"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 17 to the number of member "butrgfl"
  updateStage
  puppetSprite 17, FALSE
  puppetSound 0
  go "amc"
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
 
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 36 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 40 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  
  set the checkBoxAccess to 2
  appendFile "Q1", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  -- increment the score counter because the user got the correct ¬
answer
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 41 [script] name='' spec=0001
on mouseDown
  puppetSprite 17, TRUE
  set the castNum of sprite 17 to the number of member "butrgfl1"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 17 to the number of member "butrgfl"
  updateStage
  puppetSprite 17, FALSE
  puppetSound 0
end 







on mouseUp
  global gcount,gduplicate,gnumberlist, granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  
  -- if gcount=10 then there have already been 10 questions asked¬
so go to the results screen; if you want more than 10 questions ¬
asked then change to: if gcount = whatever max number of questions ¬
you want; remember to change the 10 graphic in the results frame and ¬
add to the code in script 67 to accomodate the additional digits¬
 - it's fairly understandable
  if gcount=10 then 
    go to "results"
  else
    -- run handler 'ran' to randomly pick a number; if duplicate¬
equals one then the number has been picked before so continue ¬
running 'ran' until a unique number has been chosen
    ran
    repeat while gduplicate =1
      ran
    end repeat
    append gnumberlist, granum
    -- go to the frame of the question number chosen
    go to "Q"&granum
    
  end if
  
  
end

-- ===== member 42 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  
  appendFile "Q1", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
  
end

on exitFrame
  pause
end

-- ===== member 43 [script] name='' spec=0001
on mouseUp
  go to "results"
end

-- ===== member 44 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q2", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
  
end




on exitFrame
  pause
end

-- ===== member 45 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore,gtime
    
  appendFile "Q2",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
end

on exitFrame
  pause
end

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 47 [script] name='' spec=0001
on mouseDown
  puppetSprite 15, TRUE
  set the castNum of sprite 15 to the number of member "exitdown"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to the number of member "exitup"
  updateStage
  puppetSprite 15, FALSE
  puppetSound 0
end



on mouseUp
  go to "amc"
end

-- ===== member 48 [script] name='' spec=0001
on exitFrame
  global ghallexam
  set ghallexam = 1
  pause
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  pause
end

-- ===== member 50 [script] name='' spec=0001
on enterFrame
  
  global gchoice, gscore, gtime
  
  
  appendFile "Q3", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
  
  puppetSprite 18,TRUE
  set the memberNum of sprite 18 = the number of member "Q3text2"
  updateStage
  put the timer into var
  repeat while the timer < var +20
    nothing
  end repeat
  set the memberNum of sprite 18 = the number of member "placeholder"
  updateStage
  
end




on exitFrame
  pause
end

-- ===== member 51 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  
  
  appendFile "Q4", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer- gtime)/60),RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 52 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  
  appendFile "Q5",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 53 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q6",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer - gtime)/60), RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
  
  puppetSprite 18,TRUE
  set the memberNum of sprite 18 = the number of member "Q6text2"
  updateStage
  put the timer into var
  repeat while the timer < var +20
    nothing
  end repeat
  set the memberNum of sprite 18 = the number of member "placeholder"
  updateStage
  
end




on exitFrame
  pause
end

-- ===== member 54 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q7", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  -- increment gscore because the answer is correct
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 55 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
   
  appendFile "Q8",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 56 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q9", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 57 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
   
  appendFile "Q10",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end




on exitFrame
  pause
end

-- ===== member 58 [script] name='' spec=0001
on enterFrame
  
  global gchoice, gtime
  
  appendFile "Q3", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
  puppetSprite 18,TRUE
  set the memberNum of sprite 18 = the number of member "Q3text2"
  updateStage
  put the timer into var
  repeat while the timer < var +20
    nothing
  end repeat
  set the memberNum of sprite 18 = the number of member "placeholder"
  updateStage
  
  
end




on exitFrame
  pause
end

-- ===== member 60 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
    
  appendFile "Q4", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 61 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
    
  appendFile "Q5", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 62 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q6", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
  
   puppetSprite 18,TRUE
  set the memberNum of sprite 18 = the number of member "Q6text2"
  updateStage
  put the timer into var
  repeat while the timer < var +20
    nothing
  end repeat
  set the memberNum of sprite 18 = the number of member "placeholder"
  updateStage
  
  
  
end




on exitFrame
  pause
end

-- ===== member 63 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
    
  appendFile "Q7",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 64 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q8", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 67 [script] name='' spec=0001
on enterFrame
  global gscore
  
  
  if gscore = 0 then
    put "0" into member "scorefield"
    go to frame 125
  end if
  if gscore = 1 then
    put "1" into member "scorefield"
    go to frame 125
  end if
  if gscore = 2 then 
    put "2" into member "scorefield"
    go to frame 125
  end if
  if gscore = 3 then 
    put "3" into member "scorefield"
    go to frame 125
  end if
  if gscore = 4 then 
    put "4" into member "scorefield"
    go to frame 125
  end if
  if gscore = 5 then 
    put "5" into member "scorefield"
    go to frame 125
  end if
  if gscore = 6 then 
    put "6" into member "scorefield" 
    go to frame 125
  end if
  if gscore = 7 then 
    put "7" into member "scorefield"
    go to frame 124
  end if
  if gscore = 8 then 
    put "8" into member "scorefield"
    go to frame 124
  end if
  if gscore = 9 then 
    put "9" into member "scorefield"
    go to frame 124
  end if
  if gscore = 10 then 
    put "10" into member "scorefield"
    go to frame 124
  end if
  
  
  put "Score:"&&gscore into variable
  
  
  appendFile variable, RETURN, NumToChar(10)
  
  
end




on exitFrame
  go to the frame
end

-- ===== member 69 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q9", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 70 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q10",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 77 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q11", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 78 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
    
  appendFile "Q12", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 79 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
 
  appendFile "Q13", NumToChar(44)
  appendFile gchoice,NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 80 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q14", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 81 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q15", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 82 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
  
  appendFile "Q16", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer- gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 83 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
   
  appendFile "Q17", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 84 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
    
  appendFile "Q18", NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 85 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
   
  appendFile "Q19", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 86 [script] name='' spec=0001
on enterFrame
  global gchoice, gscore, gtime
    
  appendFile "Q20", NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60),RETURN, NumToChar(10)
  set gscore=gscore+1
end

on exitFrame
  pause
end

-- ===== member 87 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q11",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 88 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q12",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 89 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q13",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer - gtime)/60),RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 90 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q14",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 91 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q15",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 92 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q16",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 93 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q17",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 94 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q10",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer- gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
 
end

-- ===== member 95 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
  
  appendFile "Q19",  NumToChar(44)
  appendFile gchoice, NumToChar(44)
  appendFile ((the timer- gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

-- ===== member 96 [script] name='' spec=0001
on enterFrame
  global gchoice, gtime
   
  appendFile "Q20",  NumToChar(44)
  appendFile gchoice,  NumToChar(44)
  appendFile ((the timer-gtime)/60), RETURN, NumToChar(10)
  
end




on exitFrame
  pause
end

