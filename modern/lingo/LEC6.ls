-- ===== member 51 [script] name='' spec=0001
on exitFrame
  set the volume of sound 1 to 255
  updatestage
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  set the volume of sound 1 to 0
  set the visible of sprite 18 to false
  updatestage
end

-- ===== member 71 [script] name='' spec=0003
on startMovie
  
  repeat with i = 44 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 21 to 21
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 27 to 27
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  set the visible of sprite 18 to false
  set the picture of cast "Meter" to the picture of cast "Meter1"
  updatestage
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

on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 6
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 5
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 4
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go  "menu"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 3
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 2
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go "last"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

----------------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------
on texthighlight
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec6" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (45) then
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec6" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  ----------------------------------------------------------------

-- ===== member 72 [script] name='' spec=0001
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

-- ===== member 73 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec7"
end

-- ===== member 74 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 75 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 76 [script] name='' spec=0001
on exitFrame
  go to frame 37
end

-- ===== member 77 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 78 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 79 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec5"
end

-- ===== member 80 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame
end

-- ===== member 81 [script] name='' spec=0001
on exitFrame
  go to frame 5
end

-- ===== member 82 [script] name='' spec=0001
on exitFrame
  go "next"
end

-- ===== member 84 [script] name='' spec=0001
on exitframe
  if sprite 21 intersects 28 then
    vr
    put "0.0" into field "display"
    set the picture of cast "meter" to the picture of cast "meter0"
    dontpassevent
  else
    
    if  field "vPos" > 208 then
      set the visible of sprite 18 to false
    else
      if  field "vPos" < 207 then
        set the visible of sprite 18 to true
      end if
    end if
    
    
    put field "vpos" + field "vpos2" into field "vPosmaster"
    if  field "vPosmaster" < 308 then
      set the picture of cast "meter" to the picture of cast "meter2.5"
      set the volume of sound 1 to 50
      put "2.2" into field "display"
      updatestage
    else
      if  field "vPosmaster" > 458 then
        set the volume of sound 1 to 0
        set the picture of cast "meter" to the picture of cast "meter0"
        set the visible of sprite 18 to false
        put "0.0" into field "display"
        updatestage
      else
        meter
      end if
    end if
    vr
    setUpSprites [46,47,48]
    animationRoll [46,47,48],[2,4,6],[1,3,5]
  end if
    setUpSprites [46,47,48]
    animationRoll [46,47,48],[2,4,6],[1,3,5]
end

-- ===== member 90 [script] name='' spec=0003
on VR
  repeat with t = 21 to 21
    if rollOver (t) then
      repeat while rollOver (t)
        set the cursor of sprite (t) to [the number of member "pointer", the number of member "pointer mask"]
        put the castNum of sprite 8 into variable
        set variable = member 35
        set the castNum of sprite 8 to variable
        meter
        put the mouseV into field "vPos"  
        if the mousedown then 
          put slider() into percent
          repeat while the stilldown
            put the mouseV into field "vPos"  
            slider
            set freq= ((347-the locV of sprite 9)*20000/10)
            put freq into field "frequency"
            meter
            
            updatestage
          end repeat
        end if
      end repeat
      put the mouseV into field "vPos" 
      if  field "vPos" > 208 then
        set the visible of sprite 18 to false
      else
        if  field "vPos" < 207 then
          set the visible of sprite 18 to true
        end if
      end if
      
      set variable = member 33
      set the castNum of sprite 8 to variable
      set freq= ((347-the locV of sprite 9)*20000/10)
      put freq into field "frequency"
      updatestage
    end if
  end repeat
  
  
  
  repeat with t = 27 to 27
    if rollOver (t) then
      repeat while rollOver (t)
        put the castNum of sprite 8 into variable
        set variable = member 34
        set the castNum of sprite 8 to variable
        set the cursor of sprite (t) to [the number of member "pointer", the number of member "pointer mask"]
        meter
        
        if  field "vPos2" < 180 then
          set the picture of cast "Rest" to the picture of cast "Rest5"
        else
          set the picture of cast "Rest" to the picture of cast "Rest1"
        end if
        if the mousedown then 
          repeat while the stilldown
            put slider2() into percent2
            put the mouseV into vPos2
            put vPos2 into field "vPos2"
            set freq2= ((347-the locV of sprite 12)*10000/40)
            put freq2 into field "frequency2"
            meter
            
            updatestage
          end repeat
        end if
      end repeat
      if  field "vPos2" < 190 then
        set the picture of cast "Rest" to the picture of cast "Rest5"
      else
        set the picture of cast "Rest" to the picture of cast "Rest1"
      end if
      set the castNum of sprite 8 to variable
      set variable = member 33
      set freq2= ((347-the locV of sprite 12)*10000/40)
      put freq2 into field "frequency2"
      updatestage
    end if
  end repeat
end



on slider
  global freq ,freq2, gmasterfreq
  put sprite 21 into spriteNum
  puppetSprite spriteNum, TRUE
  set the constraint of sprite 21 to sprite 20
  put the rect of sprite 20 into limitRect
  put the top of limitRect  into topLimit
  put the bottom of limitRect  into bottomLimit
  repeat while the mouseDown
    put the mouseV into vPos
    put max(topLimit,vPos) into vPos
    put min(bottomLimit,vPos) into vPos
    set the locV of sprite spriteNum = vPos
    set freq= ((347-the locV of sprite 21)*20000/10)
    put freq into field "frequency"
    put field "frequency" + field "frequency2" into field "masterfrequency"
    put vPos into field "vpos"
    updateStage
  end repeat
  put float(vPos- topLimit)/float(bottomLimit - topLimit) into percent
  return percent
  set the floatPrecision = 1
  set freq= ((347-the locV of sprite 21)*20000/10)
  put freq into field "frequency"
  put field "frequency" + field "frequency2" into field "masterfrequency"
end 


on slider2
  global vPos2,freq2
  put sprite 27 into spriteNum
  puppetSprite spriteNum, TRUE
  set the constraint of sprite 27 to sprite 26
  put the rect of sprite 26 into limitRect
  put the top of limitRect  into topLimit
  put the bottom of limitRect  into bottomLimit
  repeat while the mouseDown
    put the mouseV into vPos2
    put max(topLimit,vPos2) into vPos2
    put min(bottomLimit,vPos2) into vPos2
    set the locV of sprite spriteNum = vPos2
    set freq2= ((347-the locV of sprite 27)*50000/40)
    put freq2 into field "frequency2"
    put vPos2 into field "vpos2"
    put field "frequency" + field "frequency2" into field "masterfrequency"
    updateStage
  end repeat
  put float(vPos2- topLimit)/float(bottomLimit - topLimit) into percent2
  return percent2
  set freq2= ((347-the locV of sprite 27)*50000/40)
  put freq2 into field "frequency2"
  put field "frequency" + field "frequency2" into field "masterfrequency"
end 


on meter
  if sprite 21 intersects 28 then
    put "0.0" into field "display"
    set the picture of cast "meter" to the picture of cast "meter0"
    dontpassevent
  else
    put char 1 of field "masterfrequency"& char 2 of field "masterfrequency" into field "numbers"
    
    put field "vpos" + field "vpos2" into field "vPosmaster"
    if  field "vPosmaster" < 308 then
      set the picture of cast "meter" to the picture of cast "meter2.5"
      put "2.2" into field "display"
      updatestage
    else
      if  field "vPosmaster" > 458 then
        set the picture of cast "meter" to the picture of cast "meter0"
        
        put "0.0" into field "display"
        updatestage
      else
        metercontinue
      end if
    end if
  end if
end



on  metercontinue
  put char 1 of field "masterfrequency"& char 2 of field "masterfrequency" into field "numbers"
  
  put field "vpos" + field "vpos2" into field "vPosmaster"
  if field "numbers" = 25 then 
    set the picture of cast "meter" to the picture of cast "meter0"
    set the volume of sound 1 to 0
    put "0.0" into field "display"
    updatestage
  end if
  
  if field "numbers" = 26 then 
    set the picture of cast "meter" to the picture of cast "meter1.5"
    set the volume of sound 1 to 40
    put "1.2" into field "display"
    updatestage
  end if
  
  if field "numbers" = 27 then 
    set the picture of cast "meter" to the picture of cast "meter1.5"
    set the volume of sound 1 to 40
    put "1.6" into field "display"
    updatestage
  end if
  
  if field "numbers" = 28 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "2.0" into field "display"
    updatestage
  end if
  
  if field "numbers" = 29 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "2.8" into field "display"
    updatestage
  end if
  
  
  if field "numbers" = 30 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "3.0" into field "display"
    updatestage
  end if
  
  if field "numbers" = 31 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "3.5" into field "display"
    updatestage
  end if
  
  if field "numbers" = 32 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "4.1" into field "display"
    updatestage
  end if
  
  
  if field "numbers" = 33 then 
    set the picture of cast "meter" to the picture of cast "meter5.0"
    set the volume of sound 1 to 140
    put "4.4" into field "display"
    updatestage
  end if
  
  if field "numbers" = 34 then 
    set the picture of cast "meter" to the picture of cast "meter5.0"
    set the volume of sound 1 to 140
    put "5.0" into field "display"
    updatestage
  end if
  
  if field "numbers" = 35 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 50
    put "2.5" into field "display"
    updatestage
  end if
  
  
  if field "numbers" = 36 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "7.2" into field "display"
    updatestage
  end if
  
  if field "numbers" = 37 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "7.5" into field "display"
    updatestage
  end if
  
  if field "numbers" = 38 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "7.9" into field "display"
    updatestage
  end if
  
  if field "numbers" = 39 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "8.1" into field "display"
    updatestage
  end if
  
  if field "numbers" = 40 then 
    set the picture of cast "meter" to the picture of cast "meter9"
    set the volume of sound 1 to 200
    put "9.2" into field "display"
    updatestage
  end if
  
  
  if field "numbers" = 41 then 
    set the picture of cast "meter" to the picture of cast "meter10"
    set the volume of sound 1 to 255
    put "9.9" into field "display"
    updatestage
  end if 
  
  if field "numbers" = 42 then 
    set the picture of cast "meter" to the picture of cast "meter9"
    set the volume of sound 1 to 200
    put "9.2" into field "display"
    updatestage
  end if
  
  if field "numbers" = 43 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "8.7" into field "display"
    updatestage
  end if
  
  if field "numbers" = 44 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "8.5" into field "display"
    updatestage
  end if
  
  if field "numbers" = 45 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "7.9" into field "display"
    updatestage
  end if
  
  if field "numbers" = 46 then 
    set the picture of cast "meter" to the picture of cast "meter7.5"
    set the volume of sound 1 to 200
    put "7.5" into field "display"
    updatestage
  end if
  
  if field "numbers" = 47 then 
    set the picture of cast "meter" to the picture of cast "meter5.0"
    set the volume of sound 1 to 140
    put "5.8" into field "display"
    updatestage
  end if
  
  if field "numbers" = 48 then 
    set the picture of cast "meter" to the picture of cast "meter5.0"
    set the volume of sound 1 to 140
    put "5.0" into field "display"
    updatestage
  end if
  
  
  if field "numbers" = 49 then 
    set the picture of cast "meter" to the picture of cast "meter5.0"
    set the volume of sound 1 to 140
    put "4.3" into field "display"
    updatestage
  end if
  
  if field "numbers" = 50 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 40
    put "3.1" into field "display"
    updatestage
  end if
  
  if field "numbers" = 51 then 
    set the picture of cast "meter" to the picture of cast "meter2.5"
    set the volume of sound 1 to 40
    put "2.5" into field "display"
    updatestage
  end if
end

-- ===== member 97 [script] name='' spec=0001
on exitframe
  if sprite 21 intersects 28 then
    vr
    put "0.0" into field "display"
    set the picture of cast "meter" to the picture of cast "meter0"
    dontpassevent
  else
    
    if  field "vPos" > 208 then
      set the visible of sprite 18 to false
    else
      if  field "vPos" < 207 then
        set the visible of sprite 18 to true
      end if
    end if
    
    put field "vpos" + field "vpos2" into field "vPosmaster"
    if  field "vPosmaster" < 308 then
      set the picture of cast "meter" to the picture of cast "meter2.5"
      set the volume of sound 1 to 50
      put "2.2" into field "display"
      updatestage
    else
      if  field "vPosmaster" > 458 then
        set the volume of sound 1 to 0
        set the picture of cast "meter" to the picture of cast "meter0"
        set the visible of sprite 18 to false
        put "0.0" into field "display"
        updatestage
      else
        meter
      end if
    end if
    vr
    setUpSprites [46,47,48]
    animationRoll [46,47,48],[2,4,6],[1,3,5]
    go to frame 6
  end if
    setUpSprites [46,47,48]
    animationRoll [46,47,48],[2,4,6],[1,3,5]
  go to frame 6
end

-- ===== member 98 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetsound "CLICK.WAV"
  updatestage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 99 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetsound "CLICK.WAV"
  updatestage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 106 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetsound "CLICK.WAV"
  updatestage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 107 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetsound "CLICK.WAV"
  updatestage
  repeat while the stillDown
    nothing
  end repeat
  put "C7" into field "gGlossaryframe"
  put "lec6" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
end


on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

