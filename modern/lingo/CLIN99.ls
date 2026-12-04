-- ===== member 32 [script] name='' spec=0003
on startMovie
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 43 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 18 to 19
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
end startMovie

-------------------------------------------------------------------------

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

-------------------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    puppetsprite (i) , false
    updatestage
  end repeat
end puppet

-------------------------------------------------------------------------

on highlight
  
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = variable + 1
    repeat while rollOver (48)
      set the cursor of sprite (48) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 48 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "next"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = variable + 1
    repeat while rollOver (47)
      set the cursor of sprite (47) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "menu"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = variable + 1
    repeat while rollOver (46)
      set the cursor of sprite (46) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 46 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "last"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-------------------------------------------------------------------------

on texthighlight
  
  if rollOver (20) then
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "L1" into field "gGlossaryframe"
        put "clin97" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
end texthighlight

---------------------------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

---------------------------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

-- ===== member 33 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

-- ===== member 34 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 35 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 36 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 1
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 37 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 16 to 3
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 38 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 5
  puppet
  puppetSound 0
  updatestage
  go  "next"
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  go to frame 17
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin98"
end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin100"
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 44 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  put "L1" into field "gGlossaryframe"
  put "clin66" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
   go to "terms"
  abort
end

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[8,10,12],[7,9,11]
  updatestage
end

-- ===== member 46 [script] name='' spec=0001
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
  updatestage
  go  "last"
end

-- ===== member 47 [script] name='' spec=0001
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
  updatestage
  go  "menu"
end

-- ===== member 48 [script] name='' spec=0001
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
  updatestage
  go  "next"
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[8,10,12],[7,9,11]
  updatestage
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 8
  else
    go to frame 13
  end if
end

-- ===== member 51 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  put "B1" into field "gGlossaryframe"
  put "clin99" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  go to "terms"
  abort
end

-- ===== member 58 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  put "C9" into field "gGlossaryframe"
  put "clin99" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  go to "terms"
  abort
end

-- ===== member 59 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  put "A1" into field "gGlossaryframe"
  put "clin99" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  go to "terms"
  abort
end

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[8,10,12],[7,9,11]
  updatestage
  go to frame 13
end

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  global gcapacitive
  if gcapacitive = 5 then
    set gcapacitive = 6
  end if
  put gcapacitive into member "gcapacitive"
end

-- ===== member 62 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  set the soundEnabled to true
  puppetsound 0
  updatestage
end

