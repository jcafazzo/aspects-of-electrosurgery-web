-- ===== member 34 [script] name='' spec=0001
on mouseUp
  puppetSprite 11, TRUE
  set the member of sprite 11 = the number of member "crossmrkgreen"
  go to marker(2)
end

-- ===== member 35 [script] name='' spec=0001
on mouseUp
  go to marker(1)
end

-- ===== member 36 [script] name='' spec=0003
on startMovie
  global gscore2, gcount, gnumberlist,gduplicate
  set gscore2=0
  set gcount=0
  set gnumberlist=[]
  set gduplicate=0
  
  put "0" into field "scorefield"
  
  repeat with zz = 9 to 13 
    set the cursor of sprite (zz) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with zz = 25 to 26 
    set the cursor of sprite (zz) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

on ran
  global granum, gnumberlist, gduplicate,gcount
  put random(13) into granum
  put granum into field "random"
  check
end 

on ran2
  global granum, gnumberlist, gduplicate,gcount
  put random(13) into granum
  put granum into field "random"
  go to frame "Q"&granum
end

-- ===== member 37 [script] name='' spec=0001
on mouseDown
  global gquestionNum 
  set gquestionNum = gquestionNum + 1
  put gquestionNum into field "Questions"
  puppet
  add
 puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
   ran
end 

on mouseUp
  global granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  check
  puppet
end

-- ===== member 38 [script] name='' spec=0001
on enterFrame
 continue
end

on exitFrame
  go the frame
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 40 [script] name='' spec=0001
on mouseUp
  set the soundlevel to 0
  updatestage
  go the frame
end

-- ===== member 41 [script] name='' spec=0001
on mouseDown
  puppet
  puppetSprite 26, TRUE
  set the castNum of sprite 26 to the number of member "exitdown"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 26 to the number of member "exitup"
  updateStage
  puppetSprite 26, FALSE
  puppetSound 0
end

on mouseUp
  go to "end"
end

-- ===== member 42 [script] name='' spec=0003
on puppet 
  repeat with i = 9 to 13 
    set the puppet of sprite (i) to false
  end repeat
  updatestage
end puppet

-- ===== member 43 [script] name='' spec=0001
on mouseUp
  puppetSprite 10, TRUE
  set the member of sprite 10 = the number of member "crossmrkgreen"
  go to marker(2)
end

-- ===== member 44 [script] name='' spec=0001
on mouseUp
  puppetSprite 9, TRUE
  set the member of sprite 9 = the number of member "crossmrkgreen"
  go to marker(2)
end

-- ===== member 45 [script] name='' spec=0001
on mouseUp
  puppetSprite 12, TRUE
  set the member of sprite 12 = the number of member "crossmrkgreen"
  go to marker(2)
end

-- ===== member 46 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 2 into line 2 of field "track"
  go the frame
end

-- ===== member 47 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 3 into line 3 of field "track"
  go the frame
end

-- ===== member 48 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 4 into line 4 of field "track"
  go the frame
end

-- ===== member 49 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 5 into line 5 of field "track"
  go the frame
end

-- ===== member 50 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 6 into line 6 of field "track"
  go the frame
end

-- ===== member 51 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 7 into line 7 of field "track"
  go the frame
end

-- ===== member 52 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 8 into line 8 of field "track"
  go the frame
end

-- ===== member 53 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 9 into line 9 of field "track"
  go the frame
end

-- ===== member 54 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 9 into line 9 of field "track"
  go the frame
end

-- ===== member 55 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 10 into line 10 of field "track"
  go the frame
end

-- ===== member 56 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 11 into line 11 of field "track"
  go the frame
end

-- ===== member 57 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 12 into line 12 of field "track"
  go the frame
end

-- ===== member 58 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 14 into line 14 of field "track"
  go the frame
end

-- ===== member 59 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 1 into line 1 of field "track"
  go the frame
end

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  global gquestionNum,gscore2
  set gscore2= 0
  put gscore2 into field "gscore2" 
  set gquestionNum = 0
  set gscore2 = 0010
  go the frame
end

-- ===== member 61 [script] name='' spec=0003
on add
  wheretogo
end

on wheretogo
  global gTenQuestions,granum
  if field "Questions" = 11 then
    go to "results"
  else
    go to frame "Q"&granum 
  end if
end if
end


on check
global granum
if line 1 of field "track" = field "random" then
go the frame
ran
else 
if line 2 of field "track" = field "random" then
go the frame
ran
else 
if line 3 of field "track" = field "random" then
go the frame
ran
else 
if line 4 of field "track" = field "random" then
go the frame
ran
else 
if line 5 of field "track" = field "random" then
go the frame
ran
else 
if line 6 of field "track" = field "random" then
go the frame
ran
else 
if line 7 of field "track" = field "random" then
go the frame
ran
else 
if line 8 of field "track" = field "random" then
go the frame
ran
else 
if line 9 of field "track" = field "random" then
go the frame
ran
else 
if line 10 of field "track" = field "random" then
go the frame
ran
else 
if line 11 of field "track" = field "random" then
go the frame
ran
else 
if line 12 of field "track" = field "random" then
go the frame
ran
else 
if line 13 of field "track" = field "random" then
go the frame
ran
else 
if line 14 of field "track" = field "random" then
go the frame
ran
else 
if line 15 of field "track" = field "random" then
go the frame
ran
else 
add
end if
end if
end if
end if
end if
end if
end if
end if
end if  
end if
end if
end if
end if
end if
end if
end if
end

-- ===== member 62 [script] name='' spec=0003
on puppeton
  repeat with m = 1 to 48 
    set the puppet of sprite (m) to true
  end repeat
end

-- ===== member 63 [script] name='' spec=0001
on mouseDown
  global gquestionNum 
  set gquestionNum = gquestionNum + 1
  put gquestionNum into field "Questions"
  puppet
  puppetSprite 25, TRUE
  set the castNum of sprite 25 to the number of member "button"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 25 to the number of member "buttonoff"
  puppetsound 0
  updateStage
  puppetSprite 25, FALSE
  ran2
end 

on mouseUp
  global granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  global gscore2
  if gscore2 = 1 then
    put 1 into field "scorefield"
    go to frame 123
  end if
  if gscore2 = 2 then
    put 2 into field "scorefield"
    go to frame 123
  end if
  if gscore2 =3 then
    put 3 into field "scorefield"
    go to frame 123
  end if
  if gscore2 = 4 then
    put 4 into field "scorefield"
    go to frame 123
  end if
  if gscore2 = 5 then
    put 5 into field "scorefield"
    go to frame 123
  end if
  if gscore2 = 6 then
    put 6 into field "scorefield"
    go to frame 123
  end if
  if gscore2 = 7 then
    put 7 into field "scorefield"
    go to frame 124
  end if
  if gscore2 = 8 then
    put 8 into field "scorefield"
    go to frame 124
  end if
  if gscore2 = 9 then
    put 9 into field "scorefield"
    go to frame 124
  end if
  if gscore2 = 10 then
    put 10 into field "scorefield"
    go to frame 124
  end if
  updatestage
end

-- ===== member 65 [script] name='' spec=0001
on mouseDown
  global gquestionNum,gscore2,gquestionNum 
  set gscore2= field "gscore2" + 1
  put gscore2 into field "gscore2"
  set gquestionNum = gquestionNum + 1
  put gquestionNum into field "Questions"
  puppet
  add
  --puppetSprite 25, TRUE
  --set the castNum of sprite 25 to the number of member "button"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  --set the castNum of sprite 25 to the number of member "buttonoff"
  --puppetsound 0
  --updateStage
  --puppetSprite 25, FALSE
  ran
end 

on mouseUp
  global granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  check
  puppet
end

-- ===== member 66 [script] name='' spec=0001
on exitframe
  global gTenQuestions,gquestionNum
  put 13 into line 13 of field "track"
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  pause
end

-- ===== member 68 [script] name='' spec=0003
on checkSprites15
  
  if (sprite 28 intersects sprite 31) and not(sprite 29 intersects sprite 31) and not(sprite 30 intersects sprite 31) then
    set the loc of sprite 28 to point(507, 73)
    updateStage
  else if (sprite 28 intersects sprite 32) and not(sprite 29 intersects sprite 32) and not(sprite 30 intersects sprite 32) then 
    set the loc of sprite 28 to point(507, 172)
    updateStage
  else if (sprite 28 intersects sprite 33) and not(sprite 29 intersects sprite 33) and not(sprite 30 intersects sprite 33) then
    set the loc of sprite 28 to point(507,271)
    updateStage
  end if
  
  if (sprite 29 intersects sprite 31) and not(sprite 28 intersects sprite 31) and not(sprite 30 intersects sprite 31) then
    set the loc of sprite 29 to point(507, 73)
    updateStage
  else if (sprite 29 intersects sprite 32) and not(sprite 28 intersects sprite 32) and not(sprite 30 intersects sprite 32) then 
    set the loc of sprite 29 to point(507, 172)
    updateStage
  else if (sprite 29 intersects sprite 33) and not(sprite 28 intersects sprite 33) and not(sprite 30 intersects sprite 33) then
    set the loc of sprite 29 to point(507,271)
    updateStage
  end if
  
  if (sprite 30 intersects sprite 31) and not(sprite 28 intersects sprite 31) and not(sprite 29 intersects sprite 31) then
    set the loc of sprite 30 to point(507, 73)
    updateStage
  else if (sprite 30 intersects sprite 32) and not(sprite 28 intersects sprite 32) and not(sprite 29 intersects sprite 32) then 
    set the loc of sprite 30 to point(507, 172)
    updateStage
  else if (sprite 30 intersects sprite 33) and not(sprite 28 intersects sprite 33) and not(sprite 29 intersects sprite 33) then
    set the loc of sprite 30 to point(507,271)
    updateStage
  end if
  
end on checkSprites15

-- ===== member 69 [script] name='' spec=0001
on enterFrame
  global gchoice,gcount, gtime
  put the timer into gtime
  repeat with m = 28 to 30 
    set the puppet of sprite (m) to true
    set the moveableSprite of sprite (m) to TRUE
  end repeat
end

on exitFrame
  set the mouseUpScript = "Checksprites15"
  global gchoice
  -- if the sprites are in the correct boxes then go to 'correct' frame
  if (sprite 28 within sprite 32) and (sprite 29 within sprite 33) and (sprite 30 within sprite 31) and the mouseUp then 
    set gchoice = "correct"
    set the mouseUpScript to empty
    put the timer into var
    repeat while the timer < var +20
      nothing 
    end repeat
    go to marker(1)
    -- otherwise, if the sprites are not in the correct boxes but all ¬
the boxes are filled then go to the 'incorrect' frame
  else if ((sprite 28 within sprite 31) or(sprite 28 within sprite 32) or (sprite 28 within sprite 33)) and ((sprite 29 within sprite 31) or (sprite 29 within sprite 32) or (sprite 29 within sprite 33)) and ((sprite 30 within sprite 31) or (sprite 30 within sprite 32) or (sprite 30 within sprite 33)) and the mouseUp then 
    puppetSprite 28, FALSE
    puppetSprite 29, FALSE
    puppetSprite 30, FALSE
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

-- ===== member 71 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 72 [script] name='' spec=0001
on mouseDown
  puppet
  puppetSprite 25, TRUE
  set the castNum of sprite 25 to the number of member "button"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 25 to the number of member "buttonoff"
  puppetsound 0
  updateStage
  puppetSprite 25, FALSE
  go "amc"
end

-- ===== member 132 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 153 [script] name='' spec=0001
on mouseDown
  global gquestionNum,gscore2,gquestionNum 
  set gscore2= field "gscore2" + 1
  put gscore2 into field "gscore2"
  set gquestionNum = gquestionNum + 1
  put gquestionNum into field "Questions"
  puppet15
  add
  puppetSprite 25, TRUE
  set the castNum of sprite 25 to the number of member "button"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 25 to the number of member "buttonoff"
  puppetsound 0
  updateStage
  puppetSprite 25, FALSE
  ran
end 

on mouseUp
  global granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  check
  puppet
end

-- ===== member 154 [script] name='' spec=0001
on mouseDown
  global gquestionNum 
  set gquestionNum = gquestionNum + 1
  put gquestionNum into field "Questions"
  puppet15
  add
  puppetSprite 25, TRUE
  set the castNum of sprite 25 to the number of member "button"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 25 to the number of member "buttonoff"
  puppetsound 0
  updateStage
  puppetSprite 25, FALSE
  ran
end 

on mouseUp
  global granum
  repeat with i = 1 to 48
    puppetSprite i, FALSE
  end repeat
  check
  puppet
end

-- ===== member 155 [script] name='' spec=0003
on puppet15
  repeat with t = 28 to 30
    set the puppet of sprite (t) to false
  end repeat
  updatestage
end

-- ===== member 156 [script] name='' spec=0001
on exitFrame
  repeat with i = 1 to 15
    put 0 into line (i) of field "track"
    put 0 into line 1 of field "random"
    put 0 into line 1 of field "Questions"
    put 0 into line 1 of field "gscore2"
  end repeat
end

-- ===== member 158 [script] name='' spec=0001
on mouseDown
  puppet
  puppetSprite 26, TRUE
  set the castNum of sprite 26 to the number of member "exitdown"
  puppetSound "click.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 26 to the number of member "exitup"
  updateStage
  puppetSprite 26, FALSE
  puppetSound 0
end

on mouseUp
  go to "amc"
end

-- ===== member 159 [script] name='' spec=0001
on exitFrame
  pause
end

-- ===== member 160 [script] name='' spec=0001
on exitFrame
  global gLabExam
  set gLabExam = 1 
  pause
end

