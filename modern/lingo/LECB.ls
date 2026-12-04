-- ===== member 1 [script] name='' spec=0001
on exitFrame
  go to the frame 
end

on enterFrame
    puppetsprite 27,FALSE
  puppetsprite 24,FALSE
  puppetsprite 6, FALSE
end

-- ===== member 2 [script] name='' spec=0001
on exitFrame
  global loop
  set loop = loop +1
end

-- ===== member 3 [script] name='' spec=0001
on enterFrame
  puppetsprite 27,TRUE
  puppetsprite 24,TRUE
  set the visible of sprite 24 to TRUE
  puppetsprite 38,TRUE
  set the visible of sprite 38 to FALSE
  puppetsprite 39,TRUE  
  set the visible of sprite 39 to FALSE
  puppetsprite 6, TRUE
  set the visible of sprite 38 to FALSE
  set the visible of sprite 39 to FALSE
   setUpSprites [46,47,48]
  animationRoll [46,47,48],[194,196,198],[193,195,197]
end




on idle
  global resistance,voltage,current
  set the constraint of sprite 33 to 32
  set the constraint of sprite 35 to 34
  set the floatPrecision = 1
  
  if current > 9.9 then 
    set current=9.9
  end if
  
  set resistance = (float((248-the locV of sprite 33)/float(72)))*5000+100
  set resist=(float((248-the locV of sprite 33)/float(72)))
  set voltage = (float((208-(the locV of sprite 35))/float(72)))*10000
  set current = voltage/resistance
  if current > 9.9 then 
    set current=9.9
  end if
  
  put current into field "currentField"
  puppetTempo (16-6)*(current/10)+4
  
  set the volume of sound 1 to (current/10)*255 + 1
  
  
  if current<.1 then
    set the visible of sprite 6 to TRUE
    --    set the soundLevel to 0
    set the volume of sound 1 to 0
  else 
    set the visible of sprite 6 to FALSE
  end if
  
  
  
  if resist <2 and resist>.8 then
    set the memberNum of sprite 24 to 125
    updateStage
  else if resist <.8 and resist>.6 then
    set the memberNum of sprite 24 to 126
    updateStage
  else if resist <.6 and resist>.4 then
    set the memberNum of sprite 24 to 127
  else if resist <.4 and resist>.2 then
    set the memberNum of sprite 24 to 128
    updateStage
  else
    set the memberNum of sprite 24 to 129
    updateStage
  end if
  
  updateStage
  if current<10 and current>8 then
    set the memberNum of sprite 27 to 60
    --    set the soundLevel to 5
    updateStage
  else if current<8 and current>6 then
    set the memberNum of sprite 27 to 59
    --    set the soundLevel to 4
    updateStage
  else if current<6 and current>4 then
    set the memberNum of sprite 27 to 58
    --    set the soundLevel to 3
    updateStage
  else if current<4 and current>2 then
    set the memberNum of sprite 27 to 57
    --    set the soundLevel to 2
    updateStage
  else if current<2 and current>.1 then
    set the memberNum of sprite 27 to 56
    --    set the soundLevel to 1
    updateStage
    
  end if
  
  set the cursor of sprite 35 to [150,151]
  set the cursor of sprite 21 to -1
  
  if rollover(21) and the mouseDown then 
    set the cursor of sprite 35 to [152,153]
    set the cursor of sprite 21 to [152,153]
  end if
  
  if rollover(21) then
    set the visible of sprite 38 to TRUE
  end if
  
  set the cursor of sprite 33 to [150,151]
  set the cursor of sprite 24 to -1
  
  if rollover(24) and the mouseDown then 
    set the cursor of sprite 33 to [152,153]
    set the cursor of sprite 24 to [152,153]
  end if
  
  if rollover(24) then
    set the visible of sprite 39 to TRUE
  end if
  
  
end case
end

-- ===== member 4 [script] name='' spec=0001
on exitFrame
  
  puppetsprite 27,TRUE
  puppetsprite 24,TRUE
  puppetsprite 6, TRUE
  puppetsprite 38,TRUE
  set the visible of sprite 38 to FALSE
  
  
end

on idle
  global resistance,voltage,current
  set the constraint of sprite 33 to 32
  set the constraint of sprite 35 to 34
  set the floatPrecision = 1
  
  if current > 9.9 then 
    set current=9.9
  end if
  
  set resistance = 1000
  set resist=(float((248-the locV of sprite 33)/float(72)))
  set voltage = (float((208-(the locV of sprite 35))/float(72)))*10000
  set current = voltage/resistance
  if current > 9.9 then 
    set current=9.9
  end if
  
  set the cursor of sprite 35 to [150,151]
  set the cursor of sprite 21 to -1
  
  if rollover(21) and the mouseDown then 
    set the cursor of sprite 35 to [152,153]
    set the cursor of sprite 21 to [152,153]
  end if
  
  if rollover(21) then
    set the visible of sprite 38 to TRUE
  end if
  
  set the volume of sound 1 to (current/10)*255 + 1
  
  put current into field "currentField"
  puppetTempo (16-6)*(current/10)+4
  
  if current<.1 then
    set the visible of sprite 6 to TRUE
    set the volume of sound 1 to 0
  else 
    set the visible of sprite 6 to FALSE
  end if
  
  
  
  
  updateStage
  if current<10 and current>8 then
    set the memberNum of sprite 27 to 60
    --    set the soundLevel to 5
    updateStage
  else if current<8 and current>6 then
    set the memberNum of sprite 27 to 59
    --    set the soundLevel to 4
    updateStage
  else if current<6 and current>4 then
    set the memberNum of sprite 27 to 58
    --    set the soundLevel to 3
    updateStage
  else if current<4 and current>2 then
    set the memberNum of sprite 27 to 57
    --    set the soundLevel to 2
    updateStage
  else if current<2 and current>.1 then
    set the memberNum of sprite 27 to 56
    --    set the soundLevel to 1
    updateStage
    
    
    
  end if
  
  
end

-- ===== member 5 [script] name='' spec=0003
on startMovie
  set the soundLevel to 5
  set the volume of sound 1 to 255
  
  puppetsprite 27,FALSE
  puppetsprite 24,FALSE
  puppetsprite 6, FALSE
  puppetSprite 8, FALSE
  puppetSprite 24, FALSE
    
    repeat with i = 14 to 16
      set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    end repeat
    
    repeat with i = 45 to 48
      set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    end repeat
    
    
end

-- ===== member 6 [script] name='' spec=0001
on exitFrame
  global loop
  if loop<3 then go to (the frame -1)
end

-- ===== member 7 [script] name='' spec=0001
on exitFrame
  global loop
  set loop=0
end

-- ===== member 8 [script] name='' spec=0001
on exitFrame
  set the soundLevel to 5
set the volume of sound 1 to 0
end

-- ===== member 9 [script] name='' spec=0001
on exitFrame
  set the soundLevel to 0
end

-- ===== member 10 [script] name='' spec=0001
on mouseUp
  go to "last"
  abort
end

on mouseDown
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  set the volume of sound 1 to 255
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 103
  puppetSound  "CLICK.WAV"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to 102
  updateStage
  puppetSprite 15,FALSE
end

-- ===== member 14 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[194,196,198],[193,195,197]
  go to (the frame -1)
end

-- ===== member 15 [script] name='' spec=0001
on mouseUp
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to "next"
  abort
end


on mouseDown
  set the volume of sound 1 to 255
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 46
  puppetSound  "CLICK.WAV"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 45
  updateStage
  puppetSprite 14,FALSE
end

-- ===== member 17 [script] name='' spec=0001
on mouseUp
  repeat with x = 1 to 48
    puppetSprite x, FALSE
  end repeat
  --play movie gnavigation
  play movie "lecc"
end

on mouseDown
  global gnavigation,gohms
  put gohms into member "gohms"
  
  if gohms = 1 then
    set gohms = 2
    put gohms into field "gohms"
  else
    if gohms = 2 then
      set gohms = 2
      put gohms into field "gohms"
    end if
  end if
  
  set the volume of sound 1 to 255
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 46
  puppetSound  "CLICK.WAV"
  updateStage
  --  puppetSound 0
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 45
  updateStage
  puppetSprite 14,FALSE
end

-- ===== member 18 [script] name='' spec=0001
on enterFrame
  puppetsprite 27,FALSE
  set the visible of sprite 24 to FALSE
  puppetsprite 24,FALSE
  
  puppetsprite 6, FALSE
end

-- ===== member 19 [script] name='' spec=0001
on mouseUp
  puppetSprite 8, False
  puppetSprite 24, False
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go "menu"
  abort
end

on mouseDown
  set the volume of sound 1 to 255
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to the number of member "Maindown"
  puppetSound  "CLICK.WAV"
  updateStage
  puppetSound 0
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 16  to the number of member  "Mainup"
  updateStage
  puppetSprite 16, FALSE
end

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  puppetTransition 9, 4
  go to "adjust"
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  play frame "1back" of movie "menu"
end

-- ===== member 26 [script] name='' spec=0001
on exitFrame
  puppetTransition 23, 8
end

-- ===== member 27 [script] name='' spec=0001
on exitFrame
  puppetTransition 41, 8
end

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  puppetTransition 9, 4
end

-- ===== member 29 [script] name='' spec=0001
on mouseUp
  global gnavigationback
  repeat with x = 1 to 48
    puppetSprite x, FALSE
  end repeat
  --play movie gnavigationback
 play movie "leca"
end

on mouseDown
  set the volume of sound 1 to 255
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 103
  puppetSound  "CLICK.WAV"
  updateStage
  --  puppetSound 0
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to 102
  updateStage
  puppetSprite 15,FALSE
end

-- ===== member 30 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec7"
end

-- ===== member 32 [script] name='' spec=0001
on enterFrame
  set the soundLevel to 3
end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  set the soundLevel to 4
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  set the soundLevel to 5
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec5"
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  go to the frame
end

-- ===== member 41 [script] name='' spec=0003
on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end endSetUpSprites spriteList

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end


on animationRoll spriteList,FirstList,SecondList
  repeat with SpriteSwitch = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,SpriteSwitch)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(FirstList,SpriteSwitch)
    else
      set the member of sprite thisSprite = getAt(SecondList,SpriteSwitch)
    end if
  end repeat
end

-- ===== member 42 [script] name='' spec=0001
on mousedown
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to "next"
  abort
end

-- ===== member 43 [script] name='' spec=0001
on mousedown
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to "menu"
  abort
end

-- ===== member 44 [script] name='' spec=0001
on mouseUp
  puppetTransition 41, 8
  go to "resistance"
end

on mouseDown
  set the volume of sound 1 to 255
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 46
  puppetSound  "CLICK.WAV"
  updateStage
--  puppetSound 0
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 45
  updateStage
  puppetSprite 14,FALSE
end

-- ===== member 50 [script] name='' spec=0001
on mouseUp
  go to "adjust"
end

on mouseDown
  set the volume of sound 1 to 255
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 46
  puppetSound  "CLICK.WAV"
  updateStage
--  puppetSound 0
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 45
  updateStage
  puppetSprite 14,FALSE
end

-- ===== member 55 [script] name='' spec=0001
on mousedown
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to "last"
  abort
end

-- ===== member 63 [script] name='' spec=0001
on enterFrame
  set the soundLevel to 3
  
end

-- ===== member 64 [script] name='' spec=0001
on enterFrame
    set the soundLevel to 4
end

-- ===== member 65 [script] name='' spec=0001
on enterFrame
    set the soundLevel to 5
end

-- ===== member 72 [script] name='' spec=0001
on enterFrame
    set the soundLevel to 6
end

-- ===== member 76 [script] name='' spec=0001
on exitFrame
  set the soundLevel to 5
  
  puppetsprite 27,FALSE
  puppetsprite 24,FALSE
  puppetsprite 6, FALSE
  updateStage
  
end

-- ===== member 78 [script] name='' spec=0003
on pointer total, downSound
 
  
  repeat while the stillDown
    set vert to the mouseV - the locV of sprite the clickon
    set horz to the mouseH - the locH of sprite the clickon
    set angle to 3.1415926 / 4
    put aTan (horz / (0.001 - vert)) + angle into angle
    set angle to integer(angle * (total - 1) / 3.1415926 * 2.0 + 1)
    if angle > total then set angle to total
    if angle < 1 then set angle to 1
    set the cursor of sprite 9 to [79, 80]
    if angle = 5 then
      go to "high"
    else if angle = 4 then
      go to "med-high"
    else if angle=3 then
      go to "med"
    else if angle=2 then
      go to "low"
    else if angle=1 then
      go to "adjust"
    else
      nothing
    end if
    
    
    if vert < 0 then
      set snap to word 1 of the name of cast the castNum of sprite the¬
     clickon
      put " " after snap
      put angle after snap
      set the castNum of sprite the clickon to the number of cast snap
      updateStage
    end if
  end repeat
  puppetSound 0
  updateStage
end 

on startMovie
  set the soundLevel to 6
end startMovie

