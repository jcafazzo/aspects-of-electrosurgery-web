-- ===== member 22 [script] name='' spec=0003
on startMovie 
  global gPlume
  put gPlume into member "gPlume"
  
  if gPlume = 0 then
    set gPlume = 1
    put gPlume into field "gPlume"
  else
    if gPlume = 2 then
      set gPlume = 2
      put gPlume into field "gPlume"
    end if
  end if
  
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

-------------------------------------------------------------------------

on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 978
    set the castnum of sprite 48 to variable
    puppetsound 0
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go  "menu"
        abort
      end if
      updatestage
    end repeat
    set variable = member 1936
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound  "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go "last"
        abort
      end if
      updatestage
    end repeat
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
    puppetsound 0
  else
    nothing
  end if
end highlight

-------------------------------------------------------------------------

on puppet 
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end

-------------------------------------------------------------------------

-- ===== member 23 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 5
  updateStage
  puppetSprite 14,FALSE
end

on mouseUp
  puppetSound 0
  go "next"
end

-- ===== member 24 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to 1
  updateStage
  puppetSprite 15,FALSE
end

on mouseUp
  puppetSound 0
  go "last"
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  highlightmovie
  vcrbuttons
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 26 [script] name='' spec=0001
on exitFrame
  put "0" into field "Time"
  put "0" into field "Time2"
  puppetsound 0
  updatestage
end

-- ===== member 27 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1936 then
    go to frame 6
  end if
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  monitor
  vcrbuttons2
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  SetUpSprites [17,18,19,20,21]
  puppetSprite 24, true
end

-- ===== member 29 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,1936,978]
  updatestage
end

-- ===== member 30 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 16 to 3
  updateStage
  puppetSprite 16,FALSE
end

on mouseUp
  puppetSound 0
  go  "menu"
end

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Plume3"
end

-- ===== member 32 [script] name='' spec=0001
on exitFrame 
  go to frame 3
end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  go to frame 34 of movie "Uro13"
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 35 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 36 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 45 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

