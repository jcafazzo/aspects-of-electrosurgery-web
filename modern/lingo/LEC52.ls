-- ===== member 55 [script] name='' spec=0003
on startmovie
  repeat with i = 13 to 15 
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  repeat with i = 17 to 20 
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  set the visible of sprite 43 to false
  
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
end startmovie


----------------------------------------------------------------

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

----------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end endSetUpSprites spriteList


----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

----------------------------------------------------------------

-- ===== member 56 [script] name='' spec=0001
on exitFrame
 go to frame 1 of movie "lec51"
end

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec53"
end

-- ===== member 58 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 59 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 60 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 61 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 62 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  go "last"
end

-- ===== member 63 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  go "menu"
end

-- ===== member 64 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  go "next"
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  go to frame 373
end

-- ===== member 66 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 68 [script] name='' spec=0001
on exitFrame
  puppetsprite 6,TRUE
  puppetsprite 9,TRUE
  puppetsprite 10,TRUE
  
  if field "visible" = "2398.5"  then
    -- set the visible of sprite 42 to false
    --set the visible of sprite 44 to false
    updatestage
    --  else
    --set the visible of sprite 42 to true
    --updatestage
  end if
  
  
  
  
  if the visible of sprite 43 = true then
    go the frame
  end if
  
  if the visible of sprite 43 = false then
    continue
  end if
end

on idle
  if soundbusy (1) then
    continue
    global resistance,voltage,current
    set the constraint of sprite 6 to 5
    set the constraint of sprite 9 to 8
    set the floatPrecision = 1
    if current > 9.9 then 
      set current=9.9
    end if
    set resistance = 1000
    set resist=1000/(float((248-the locV of sprite 9)/float(72)))
    set voltage = (float((208-(the locV of sprite 6))/float(72)))*10000
    put voltage into slider1
    set current = voltage/resist
    if current > 9.9 then 
      set current=9.9
    end if
    set the cursor of sprite 6 to [21,22]
    set the cursor of sprite 9 to [21,22]
    put current into field "currentField"
    put resist into field "speed"
    put slider1 into field "volt"
    put field "speed" + field "volt" into field "visible"
    puppetTempo (248-the locV of sprite 9)-46
    
    if field "speed" > 1500 then
      set the visible of sprite 43 to true
      updatestage
    else
      if field "volt" < 850 then
        set the visible of sprite 43 to true
        --set the visible of sprite 42 to false
        updatestage
      else
        
        if field "speed" < 1500 then
          set the visible of sprite 43 to false
          updatestage
        else
          if field "volt" > 850 then
            set the visible of sprite 43 to false
            -- set the visible of sprite 42 to true
            updatestage
          end if
        end if
      end if
    end if
    updatestage
    if current<10 and current>8 then
      set the memberNum of sprite 10 to 17
      updateStage
    else if current<8 and current>6 then
      set the memberNum of sprite 10 to 16
      updateStage
    else if current<6 and current>4 then
      set the memberNum of sprite 10 to 15
      updateStage
    else if current<4 and current>2 then
      set the memberNum of sprite 10 to 14
      updateStage
    else if current<2 and current>.1 then
      set the memberNum of sprite 10 to 13
      updateStage
    end if
  else
    go to frame 190
  end if
end

-- ===== member 69 [script] name='' spec=0001
on exitFrame
  puppetsprite 6,TRUE
  puppetsprite 9,TRUE
  puppetsprite 10,TRUE
  
  if field "visible" = "2398.5"  then
    -- set the visible of sprite 42 to false
    --set the visible of sprite 44 to false
    updatestage
    --  else
    --set the visible of sprite 42 to true
    --updatestage
  end if
  
  
  
  
  if the visible of sprite 43 = true then
    go the frame
  end if
  
  if the visible of sprite 43 = false then
    continue
  end if
end

on idle
  if soundbusy (1) then
    continue
    global resistance,voltage,current
    set the constraint of sprite 6 to 5
    set the constraint of sprite 9 to 8
    set the floatPrecision = 1
    if current > 9.9 then 
      set current=9.9
    end if
    set resistance = 1000
    set resist=1000/(float((248-the locV of sprite 9)/float(72)))
    set voltage = (float((208-(the locV of sprite 6))/float(72)))*10000
    put voltage into slider1
    set current = voltage/resist
    if current > 9.9 then 
      set current=9.9
    end if
    set the cursor of sprite 6 to [21,22]
    set the cursor of sprite 9 to [21,22]
    put current into field "currentField"
    put resist into field "speed"
    put slider1 into field "volt"
    put field "speed" + field "volt" into field "visible"
    puppetTempo (248-the locV of sprite 9)-46
    
    if field "speed" > 1500 then
      set the visible of sprite 43 to true
      updatestage
    else
      if field "volt" < 850 then
        set the visible of sprite 43 to true
        --set the visible of sprite 42 to false
        updatestage
      else
        
        if field "speed" < 1500 then
          set the visible of sprite 43 to false
          updatestage
        else
          if field "volt" > 850 then
            set the visible of sprite 43 to false
            -- set the visible of sprite 42 to true
            updatestage
          end if
        end if
      end if
    end if
    updatestage
    if current<10 and current>8 then
      set the memberNum of sprite 10 to 17
      updateStage
    else if current<8 and current>6 then
      set the memberNum of sprite 10 to 16
      updateStage
    else if current<6 and current>4 then
      set the memberNum of sprite 10 to 15
      updateStage
    else if current<4 and current>2 then
      set the memberNum of sprite 10 to 14
      updateStage
    else if current<2 and current>.1 then
      set the memberNum of sprite 10 to 13
      updateStage
    end if
    go to frame 4
  else
    go to frame 190
  end if
end if

end

-- ===== member 70 [script] name='' spec=0001
on exitFrame
  puppetsprite 6,TRUE
  puppetsprite 9,TRUE
  puppetsprite 10,TRUE
  
  if field "visible" = "2398.5"  then
    -- set the visible of sprite 42 to false
    --set the visible of sprite 44 to false
    updatestage
    --  else
    --set the visible of sprite 42 to true
    --updatestage
  end if
  
  
  
  
  if the visible of sprite 43 = true then
    go the frame
  end if
  
  if the visible of sprite 43 = false then
    continue
  end if
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  
end


on idle
  global resistance,voltage,current
  set the constraint of sprite 6 to 5
  set the constraint of sprite 9 to 8
  set the floatPrecision = 1
  if current > 9.9 then 
    set current=9.9
  end if
  set resistance = 1000
  set resist=1000/(float((248-the locV of sprite 9)/float(72)))
  set voltage = (float((208-(the locV of sprite 6))/float(72)))*10000
  put voltage into slider1
  set current = voltage/resist
  if current > 9.9 then 
    set current=9.9
  end if
  set the cursor of sprite 6 to [21,22]
  set the cursor of sprite 9 to [21,22]
  put current into field "currentField"
  put resist into field "speed"
  put slider1 into field "volt"
  put field "speed" + field "volt" into field "visible"
  puppetTempo (248-the locV of sprite 9)-46
  
  if field "speed" > 1500 then
    set the visible of sprite 43 to true
    updatestage
  else
    if field "volt" < 850 then
      set the visible of sprite 43 to true
      --set the visible of sprite 42 to false
      updatestage
    else
      
      if field "speed" < 1500 then
        set the visible of sprite 43 to false
        updatestage
      else
        if field "volt" > 850 then
          set the visible of sprite 43 to false
          -- set the visible of sprite 42 to true
          updatestage
        end if
      end if
    end if
  end if
  updatestage
  if current<10 and current>8 then
    set the memberNum of sprite 10 to 17
    updateStage
  else if current<8 and current>6 then
    set the memberNum of sprite 10 to 16
    updateStage
  else if current<6 and current>4 then
    set the memberNum of sprite 10 to 15
    updateStage
  else if current<4 and current>2 then
    set the memberNum of sprite 10 to 14
    updateStage
  else if current<2 and current>.1 then
    set the memberNum of sprite 10 to 13
    updateStage
  end if
end

-- ===== member 71 [script] name='' spec=0001
on exitFrame
  puppetsprite 6,TRUE
  puppetsprite 9,TRUE
  puppetsprite 10,TRUE
  
  if field "visible" = "2398.5"  then
    -- set the visible of sprite 42 to false
    --set the visible of sprite 44 to false
    updatestage
    --  else
    --set the visible of sprite 42 to true
    --updatestage
  end if
  
  
  
  
  if the visible of sprite 43 = true then
    go the frame
  end if
  
  if the visible of sprite 43 = false then
    continue
  end if
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  
end


on idle
  global resistance,voltage,current
  set the constraint of sprite 6 to 5
  set the constraint of sprite 9 to 8
  set the floatPrecision = 1
  if current > 9.9 then 
    set current=9.9
  end if
  set resistance = 1000
  set resist=1000/(float((248-the locV of sprite 9)/float(72)))
  set voltage = (float((208-(the locV of sprite 6))/float(72)))*10000
  put voltage into slider1
  set current = voltage/resist
  if current > 9.9 then 
    set current=9.9
  end if
  set the cursor of sprite 6 to [21,22]
  set the cursor of sprite 9 to [21,22]
  put current into field "currentField"
  put resist into field "speed"
  put slider1 into field "volt"
  put field "speed" + field "volt" into field "visible"
  puppetTempo (248-the locV of sprite 9)-46
  
  if field "speed" > 1500 then
    set the visible of sprite 43 to true
    updatestage
  else
    if field "volt" < 850 then
      set the visible of sprite 43 to true
      --set the visible of sprite 42 to false
      updatestage
    else
      
      if field "speed" < 1500 then
        set the visible of sprite 43 to false
        updatestage
      else
        if field "volt" > 850 then
          set the visible of sprite 43 to false
          -- set the visible of sprite 42 to true
          updatestage
        end if
      end if
    end if
  end if
  updatestage
  if current<10 and current>8 then
    set the memberNum of sprite 10 to 17
    updateStage
  else if current<8 and current>6 then
    set the memberNum of sprite 10 to 16
    updateStage
  else if current<6 and current>4 then
    set the memberNum of sprite 10 to 15
    updateStage
  else if current<4 and current>2 then
    set the memberNum of sprite 10 to 14
    updateStage
  else if current<2 and current>.1 then
    set the memberNum of sprite 10 to 13
    updateStage
  end if
  go to frame 190
end

-- ===== member 72 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  put "I1" into field "gGlossaryframe"
  put "lec52" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
end

on mouseUp
  puppet
  puppetSound 0
  go to "terms"
end

-- ===== member 73 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  put "F1" into field "gGlossaryframe"
  put "lec52" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  
end

on mouseUp
  puppet
  puppetSound 0
  go to "terms"
end

-- ===== member 86 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  put "C7" into field "gGlossaryframe"
  put "lec52" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
end

on mouseUp
  puppet
  puppetSound 0
  go to "terms"
end

-- ===== member 87 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  put "C4" into field "gGlossaryframe"
  put "lec52" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
end

on mouseUp
  puppet
  puppetSound 0
  go to "terms"
end

