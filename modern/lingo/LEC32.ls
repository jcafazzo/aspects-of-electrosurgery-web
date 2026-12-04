-- ===== member 37 [script] name='' spec=0001
on mousedown
  go to frame 9
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  setUpSprites [16]
  animationRoll [16],[18],[19]
  updatestage
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  setUpSprites [16]
  animationRoll [16],[18],[19]
  updatestage
  go to frame 5
end

-- ===== member 40 [script] name='' spec=0003
on startMovie
  repeat with i = 13 to 18
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 42 to 48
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

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 42 [script] name='' spec=0001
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

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  global gheatgen
  put gheatgen into field "gheatgen"
  if gheatgen = 2 then 
    set gheatgen = 3
  else
    if gheatgen = 3 then
      set gheatgen = 3
    end if
  end if
  go to frame 1 of movie "lec33"
end

-- ===== member 44 [script] name='' spec=0001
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

-- ===== member 45 [script] name='' spec=0001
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

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  go to frame 20
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 48 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 54 [script] name='' spec=0001
on mousedown
  puppetsound "CIRC_OFF.WAV"
  updatestage
  endsetUpSprites [18]
  puppet
  puppetsound 0
  updatestage
  go to frame 5
end

-- ===== member 55 [script] name='' spec=0001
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
  go "menu"
end

-- ===== member 56 [script] name='' spec=0001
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
  go "last"
end

-- ===== member 57 [script] name='' spec=0001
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
  go "next"
end

-- ===== member 58 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "D3" into field "gGlossaryframe"
  put "lec32" into field "gReturnMovie"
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
  endsetUpSprites [46,47,48]
  put "E2" into field "gGlossaryframe"
  put "lec32" into field "gReturnMovie"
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
  go to frame 10 of movie "lec31"
end

-- ===== member 61 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "C7" into field "gGlossaryframe"
  put "lec22" into field "gReturnMovie"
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
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
  go to frame 14
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 10
  else
    go to frame 13
  end if 
end if
end

-- ===== member 64 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "E2" into field "gGlossaryframe"
  put "lec31" into field "gReturnMovie"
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

-- ===== member 65 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "C8" into field "gGlossaryframe"
  put "lec31" into field "gReturnMovie"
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

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 7
  else
    go to frame 9
  end if 
end if
end

