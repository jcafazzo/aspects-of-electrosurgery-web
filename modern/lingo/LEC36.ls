-- ===== member 52 [script] name='' spec=0001
on exitFrame
  go to frame 175
end

-- ===== member 76 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    arrow
    intersects
    go the frame
  else
    go to frame 6
  end if
end if
end

-- ===== member 79 [script] name='' spec=0001
on mousedown
  go to frame 9
end

-- ===== member 80 [script] name='' spec=0001
on exitFrame
  setUpSprites [16]
  animationRoll [16],[18],[19]
  updatestage
end

-- ===== member 81 [script] name='' spec=0001
on exitFrame
  setUpSprites [16]
  animationRoll [16],[18],[19]
  updatestage
  go to frame 5
end

-- ===== member 82 [script] name='' spec=0003
on startMovie
  global ghuman
  if ghuman = 1 then
    set ghuman = 2
    put ghuman into field "ghuman"
  else
    if ghuman = 3 then
      set ghuman = 3
      put ghuman into field "ghuman"
    end if
  end if
  put ghuman into member "ghuman"
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 28 to 33
    set the visible of sprite (i) to false
    updatestage
  end repeat
  
  put "0" into field "Time"
  put "0" into field "Time2"
  put "0" into field "vcrdata"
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
        pauseIt 9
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
        pauseIt 9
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
        pauseIt 9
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

-- ===== member 83 [script] name='' spec=0001
on exitFrame 
  put "Rate:"&&(the movieRate of sprite 9) into line 1 of text
  put "Time:"&&(the movieTime of sprite 9) into line 2 of text
  put "Volume:"&&(the volume of sprite 9) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 9 into field "Time"
  arrow
  intersects2
  highlight
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 84 [script] name='' spec=0001
on mouseDown
  pauseIt 9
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

-- ===== member 85 [script] name='' spec=0001
on exitFrame
  global ghuman
  if ghuman = 2 then
    set ghuman = 3
    put ghuman into field "ghuman"
  else
    if ghuman = 3 then
      set ghuman = 3
      put ghuman into field "ghuman"
    end if
  end if
  put ghuman into member "ghuman"
  go to frame 1 of movie "lec37"
end

-- ===== member 86 [script] name='' spec=0001
on mouseDown
  pauseIt 9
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

-- ===== member 87 [script] name='' spec=0001
on mouseDown
  pauseIt 9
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

-- ===== member 88 [script] name='' spec=0001
on exitFrame
  go to frame 13
end

-- ===== member 89 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 90 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 94 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
end

-- ===== member 95 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 96 [script] name='' spec=0001
on mousedown
  puppetsound "CIRC_OFF.WAV"
  updatestage
  endsetUpSprites [18]
  puppet
  puppetsound 0
  updatestage
  go to frame 5
end

-- ===== member 97 [script] name='' spec=0001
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

-- ===== member 98 [script] name='' spec=0001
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

-- ===== member 99 [script] name='' spec=0001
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

-- ===== member 100 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "C4" into field "gGlossaryframe"
  put "lec28" into field "gReturnMovie"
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

-- ===== member 101 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "C7" into field "gGlossaryframe"
  put "lec28" into field "gReturnMovie"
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

-- ===== member 102 [script] name='' spec=0001
on exitFrame
  go to frame 3 of movie "lec35"
end

-- ===== member 103 [script] name='' spec=0001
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

-- ===== member 104 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
  go to frame 13
end

-- ===== member 105 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 5
  else
    go to frame 13
  end if 
end if
end

-- ===== member 106 [script] name='' spec=0003
on arrow
  set the puppet of sprite 45 to true
  set the loch of sprite 45 to the mouseH
  if the mouseH > 573 then 
    set the loch of sprite 45 = 572
  else
    if the mouseH < 212 then 
      set the loch of sprite 45 = 212
    end if
  end if
end

on intersects
  if rollOver (22) then
    put the castnum of sprite 16 into variable
    put the castnum of sprite 34 into variable34
    set variable = member 14
    set variable34 = member 45
    repeat while rollOver (22)
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 16 to variable 
      set the castnum of sprite 34 to variable34 
      arrow
      animation1
      movieTime 
      updatestage 
    end repeat
    set variable = member 13
    set variable34 = member 51
    set the castnum of sprite 16 to variable
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  if rollOver (23) then
    put the castnum of sprite 17 into variable
    put the castnum of sprite 34 into variable34
    set variable = member 16
    set variable34 = member 46
    repeat while rollOver (23) then
      set the cursor of sprite (23) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 17 to variable 
      set the castnum of sprite 34 to variable34 
      arrow
      animation2
      movieTime 
      updatestage 
    end repeat
    set variable = member 15
    set variable34 = member 51
    set the castnum of sprite 17 to variable
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (24) then
    put the castnum of sprite 18 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 18
    set variable34 = member 47
    repeat while rollOver (24) 
      set the cursor of sprite (24) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation3
      movieTime 
      updatestage 
    end repeat
    set variable1 = member 17
    set variable34 = member 51
    set the castnum of sprite 18 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  
  if rollover (25) then
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 20
    set variable34 = member 48
    repeat while rollover (25) 
      set the cursor of sprite (25) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 19 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation4
      movieTime 
      updatestage 
    end repeat
    set variable1 = member 19
    set variable34 = member 51
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if

  if rollover (26) then
    put the castnum of sprite 20 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 22
    set variable34 = member 49
    repeat while rollover (26) 
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation5
      movieTime 
      updatestage 
    end repeat
    set variable1 = member 21
    set variable34 = member 51
    set the castnum of sprite 20 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (27) then
    put the castnum of sprite 21 into variable2
    put the castnum of sprite 34 into variable34
    set variable2 = member 24
    set variable34 = member 50
    repeat while rollOver (27) 
      set the cursor of sprite (27) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable2
      set the castnum of sprite 34 to variable34
      arrow
      movieTime 
      animation6
      updatestage 
    end repeat
    set variable2 = member 23
    set variable34 = member 51
    set the castnum of sprite 21 to variable2
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
end

-- ===== member 108 [script] name='' spec=0003
on animation1
  repeat while rollover (22)
    set the visible of sprite 28 to true
    movieTime 
    arrow
    updatestage
  end repeat
  set the visible of sprite 28 to false
  updatestage
end if
end animation1


on animation2
repeat while rollover (23)
set the visible of sprite 29 to True
movieTime 
arrow
updatestage
end repeat
set the visible of sprite 29 to false
updatestage
end if
end animation2



on animation3
repeat while rollover (24)
set the visible of sprite 30 to True
movieTime 
arrow
updatestage
end repeat
set the visible of sprite 30 to false
updatestage
end if
end animation3

on animation4
repeat while rollover (25)
set the visible of sprite 31 to True
movieTime 
arrow
updatestage
end repeat
set the visible of sprite 31 to false
updatestage
end if
end animation4

on animation5
repeat while rollover (26)
set the visible of sprite 32 to True
movieTime 
arrow
updatestage
end repeat
set the visible of sprite 32 to false
updatestage
end if
end animation5

on animation6
repeat while rollover (27)
set the visible of sprite 33 to True
movieTime 
arrow
updatestage
end repeat
set the visible of sprite 33 to false
updatestage
end if
end animation6

-- ===== member 109 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 110 [script] name='' spec=0001
on exitFrame
  puppetTempo 5
  
end

-- ===== member 112 [script] name='' spec=0003
on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

on stopIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

----------------------------------------------------------------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

on movieTime 
  if the movieTime of sprite 9 = 1826 then
    put "1826" into field "Time2"
    abort
  end if
end

------------------------------------------------------

on monitor
  if field "Time" = 1826 then
    put 1826 into field "Time2"
  end if
end monitor

-- ===== member 113 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1826 then
    go to frame 5
  end if
  put "Rate:"&&(the movieRate of sprite 9) into line 1 of text
  put "Time:"&&(the movieTime of sprite 9) into line 2 of text
  put "Volume:"&&(the volume of sprite 9) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 9 into field "Time"
  arrow
  intersects
  monitor
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 117 [script] name='' spec=0003
on intersects2
  if rollover (22) then
    put the castnum of sprite 16 into variable
    put the castnum of sprite 34 into variable34
    set variable = member 14
    set variable34 = member 45
    repeat while rollover (22) 
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 16 to variable 
      set the castnum of sprite 34 to variable34 
      arrow
      animation11
      updatestage 
    end repeat
    set variable = member 13
    set variable34 = member 51
    set the castnum of sprite 16 to variable
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (23) then
    put the castnum of sprite 17 into variable
    put the castnum of sprite 34 into variable34
    set variable = member 16
    set variable34 = member 46
    repeat while rollOver (23) then
      set the cursor of sprite (23) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 17 to variable 
      set the castnum of sprite 34 to variable34 
      arrow
      animation22
      updatestage 
    end repeat
    set variable = member 15
    set variable34 = member 51
    set the castnum of sprite 17 to variable
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  if rollOver (24) then
    put the castnum of sprite 18 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 18
    set variable34 = member 47
    repeat while rollOver (24) 
      set the cursor of sprite (24) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation33
      updatestage 
    end repeat
    set variable1 = member 17
    set variable34 = member 51
    set the castnum of sprite 18 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if 
  
  
  
  if rollover (25) then
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 20
    set variable34 = member 48
    repeat while rollover (25) 
      set the cursor of sprite (25) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 19 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation44
      updatestage 
    end repeat
    set variable1 = member 19
    set variable34 = member 51
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  if rollover (26) then
    put the castnum of sprite 20 into variable1
    put the castnum of sprite 34 into variable34
    set variable1 = member 22
    set variable34 = member 49
    repeat while rollover (26) 
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable1 
      set the castnum of sprite 34 to variable34 
      arrow
      animation55
      updatestage 
    end repeat
    set variable1 = member 21
    set variable34 = member 51
    set the castnum of sprite 20 to variable1
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (27) then
    put the castnum of sprite 21 into variable2
    put the castnum of sprite 34 into variable34
    set variable2 = member 24
    set variable34 = member 50
    repeat while rollOver (27) 
      set the cursor of sprite (27) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable2
      set the castnum of sprite 34 to variable34
      arrow
      animation66
      updatestage 
    end repeat
    set variable2 = member 23
    set variable34 = member 51
    set the castnum of sprite 21 to variable2
    set the castnum of sprite 34 to variable34
    updatestage
  else
    nothing
  end if
end

-- ===== member 118 [script] name='' spec=0003
on animation11
  repeat while rollover (22)
    set the visible of sprite 28 to true
    arrow
    updatestage
  end repeat
  set the visible of sprite 28 to false
  updatestage
end if
end animation11


on animation22
repeat while rollover (23)
set the visible of sprite 29 to True
arrow
updatestage
end repeat
set the visible of sprite 29 to false
updatestage
end if
end animation22

on animation33
repeat while rollover (24)
set the visible of sprite 30 to True
arrow
updatestage
end repeat
set the visible of sprite 30 to false
updatestage
end if
end animation33

on animation44
repeat while rollover (25)
set the visible of sprite 31 to True
arrow
updatestage
end repeat
set the visible of sprite 31 to false
updatestage
end if
end animation4

on animation55
repeat while rollover (26)
set the visible of sprite 32 to True
arrow
updatestage
end repeat
set the visible of sprite 32 to false
updatestage
end if
end animation55

on animation66
repeat while rollover (27)
set the visible of sprite 33 to True
arrow
updatestage
end repeat
set the visible of sprite 33 to false
updatestage
end if
end animation66

