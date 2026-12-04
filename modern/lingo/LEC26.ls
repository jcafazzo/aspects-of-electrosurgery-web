-- ===== member 45 [script] name='' spec=0003
on startMovie
  global gresisheat
  
  put gresisheat into field "gresisheat"
  if gresisheat = 1 then 
    set gresisheat = 2 
  else
    if gresisheat = 3 then
      set gresisheat = 3
    end if
  end if
  
  repeat with i = 6 to 10
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 13 to 16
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
    set variable = member 14
    set variable1 = member 22
    repeat while rollOver (6)
      set the cursor of sprite (6) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 6 to variable
      set the castnum of sprite 10 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 13
    set variable1 = member 21
    set the castnum of sprite 6 to variable
    set the castnum of sprite 10 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable
    put the castnum of sprite 10 into variable1
    set variable = member 16
    set variable1 = member 23
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 7 to variable
      set the castnum of sprite 10 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage 
    end repeat
    set variable = member 15
    set variable1 = member 21
    set the castnum of sprite 7 to variable
    set the castnum of sprite 10 to variable1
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
  
  if rollOver (42) then
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "V1" into field "gGlossaryframe"
        put "lec1" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec1" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
end

----------------------------------------------------------------

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 47 [script] name='' spec=0001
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

-- ===== member 48 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec27"
end

-- ===== member 49 [script] name='' spec=0001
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

-- ===== member 50 [script] name='' spec=0001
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

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 52 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  setUpSprites [18,46,47,48]
  animationRoll [18,46,47,48],[22,2,4,6],[22,1,3,5]
  updatestage
end

-- ===== member 54 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 55 [script] name='' spec=0001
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

-- ===== member 56 [script] name='' spec=0001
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

-- ===== member 57 [script] name='' spec=0001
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

-- ===== member 58 [script] name='' spec=0001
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

-- ===== member 59 [script] name='' spec=0001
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

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec25"
end

-- ===== member 61 [script] name='' spec=0001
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

-- ===== member 62 [script] name='' spec=0001
on exitFrame
  setUpSprites [18,46,47,48]
  animationRoll [18,46,47,48],[22,2,4,6],[22,1,3,5]
  updatestage
  go to frame 12
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  highlight
  parameters
  updatestage
  go the frame
end

