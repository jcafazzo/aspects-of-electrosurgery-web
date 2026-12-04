-- ===== member 57 [script] name='' spec=0003
on startMovie
  global gbioheat
  
  if gbioheat = 0 then 
    set gbioheat = 1
  else
    if gbioheat = 3 then
      set gbioheat = 3
    end if
  end if
  put gbioheat into field "gbioheat"
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 21 to 23
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 43 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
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

------------------------------------------------------------

on parameters
  if rollOver (6) then
    put the castnum of sprite 6 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 21 into variable2
    set variable = member 14
    set variable1 = member 22
    set variable2 = member 33
    repeat while rollOver (6)
      set the cursor of sprite (6) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 6 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 21 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 13
    set variable1 = member 21
    set variable1 = member 32
    set the castnum of sprite 6 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 21 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 22 into variable2
    set variable = member 16
    set variable1 = member 23
    set variable2 = member 35
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 7 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 22 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 15
    set variable1 = member 21
    set variable2 = member 34
    set the castnum of sprite 7 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 22 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (8) then
    put the castnum of sprite 8 into variable
    put the castnum of sprite 10 into variable1
    set variable = member 18
    set variable1 = member 24
    repeat while rollOver (8)
      set the cursor of sprite (8) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 8 to variable
      set the castnum of sprite 10 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 17
    set variable1 = member 21
    set the castnum of sprite 8 to variable
    set the castnum of sprite 10 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    put the castnum of sprite 9 into variable
    put the castnum of sprite 10 into variable1
    set variable = member 20
    set variable1 = member 25
    repeat while rollOver (9)
      set the cursor of sprite (9) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 9 to variable
      set the castnum of sprite 10 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 19
    set variable1 = member 21
    set the castnum of sprite 9 to variable
    set the castnum of sprite 10 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (11) then
    put the castnum of sprite 11 into variable
    put the castnum of sprite 10 into variable1
    set variable = member 29
    set variable1 = member 26
    repeat while rollOver (11)
      set the cursor of sprite (11) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 11 to variable
      set the castnum of sprite 10 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 28
    set variable1 = member 21
    set the castnum of sprite 11 to variable
    set the castnum of sprite 10 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (12) then
    put the castnum of sprite 12 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 23 into variable2
    set variable = member 31
    set variable1 = member 27
    set variable2 = member 37
    repeat while rollOver (12)
      set the cursor of sprite (12) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 12 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 23 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 30
    set variable1 = member 21
    set variable2 = member 36
    set the castnum of sprite 12 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 23 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 6 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 21 into variable2
    set variable = member 14
    set variable1 = member 22
    set variable2 = member 33
    repeat while rollOver (21)
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 6 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 21 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 13
    set variable1 = member 21
    set variable2 = member 32
    set the castnum of sprite 6 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 21 to variable2
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (22) then
    put the castnum of sprite 7 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 22 into variable2
    set variable = member 16
    set variable1 = member 23
    set variable2 = member 35
    repeat while rollOver (22)
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 7 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 22 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 15
    set variable1 = member 21
    set variable2 = member 34
    set the castnum of sprite 7 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 22 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (23) then
    put the castnum of sprite 12 into variable
    put the castnum of sprite 10 into variable1
    put the castnum of sprite 23 into variable2
    set variable = member 31
    set variable1 = member 27
    set variable2 = member 37
    repeat while rollOver (23)
      set the cursor of sprite (23) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 12 to variable
      set the castnum of sprite 10 to variable1
      set the castnum of sprite 23 to variable2
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 30
    set variable1 = member 21
    set variable2 = member 36
    set the castnum of sprite 12 to variable
    set the castnum of sprite 10 to variable1
    set the castnum of sprite 23 to variable2
    updatestage
  else
    nothing
  end if
  
end parameters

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
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "E3" into field "gGlossaryframe"
        put "lec33" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec33" into field "gReturnMovie"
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
        put "P2" into field "gGlossaryframe"
        put "lec33" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
end

----------------------------------------------------------------

-- ===== member 58 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 59 [script] name='' spec=0001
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

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec34"
end

-- ===== member 61 [script] name='' spec=0001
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

-- ===== member 62 [script] name='' spec=0001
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

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 64 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  setUpSprites [18,46,47,48]
  animationRoll [18,46,47,48],[22,2,4,6],[22,1,3,5]
  updatestage
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 67 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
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

-- ===== member 68 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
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

-- ===== member 69 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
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

-- ===== member 70 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  put "V1" into field "gGlossaryframe"
  put "lec2" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 71 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  put "C7" into field "gGlossaryframe"
  put "lec2" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 72 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec32"
end

-- ===== member 73 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [18,46,47,48]
  put "C4" into field "gGlossaryframe"
  put "lec2" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 74 [script] name='' spec=0001
on exitFrame
  setUpSprites [18,46,47,48]
  animationRoll [18,46,47,48],[22,2,4,6],[22,1,3,5]
  updatestage
  go to frame 12
end

-- ===== member 75 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  parameters
  updatestage
  go the frame
end

-- ===== member 84 [script] name='' spec=0001
on exitFrame
  go to frame 6
end

