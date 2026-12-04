-- ===== member 18 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 26 [script] name='' spec=0003
on startMovie
  put "0" into field "Time"
  put "0" into field "Time2"
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with j = 13 to 15
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
   repeat with j = 4 to 6
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

------------------------------------------------------

on monitor
  if field "Time" = 1424 then
    put 1424 into field "Time2"
  end if
end monitor

------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------

-- ===== member 27 [script] name='' spec=0003
on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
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
    set variable = member 978
    set the castnum of sprite 48 to variable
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
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go  "exit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 976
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
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-- ===== member 28 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 6
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 29 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 5
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 4
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 30 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 9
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
  go "exit"
end

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  puppetsprite 1,true
end

-- ===== member 32 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1424 then
    go to frame 7
  end if
  put "Rate:"&&(the movieRate of sprite 1) into line 1 of text
  put "Time:"&&(the movieTime of sprite 1) into line 2 of text
  put "Volume:"&&(the volume of sprite 1) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 1 into field "Time"
  monitor
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame 
end

-- ===== member 35 [script] name='' spec=0001
on mouseDown
  pauseIt 1
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 6
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 36 [script] name='' spec=0001
on mouseDown
  pauseIt 1
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 9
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
  go "exit"
end

-- ===== member 37 [script] name='' spec=0001
on mouseDown
  pauseIt 1
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 5
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 4
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  global gother
  put gother into member "gother"
  if gother = 2 then
    set gother = 2
    put gother into field "gother"
  else
    if gother = 2 then
      set gother = 2
      put gother into field "gother"
    end if
  end if
  go to frame 1 of movie "Bio41"
end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio39"
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 53 [script] name='' spec=0003
on texthighlight
  if rollOver (26) then
    repeat while rollOver (26)
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "G1" into field "gGlossaryframe"
        put "Bio39" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (27) then
    repeat while rollOver (27)
      set the cursor of sprite (27) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "G2" into field "gGlossaryframe"
        put "Bio39" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (28) then
    repeat while rollOver (28)
      set the cursor of sprite (28) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "A2" into field "gGlossaryframe"
        put "Bio39" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
end

-- ===== member 55 [script] name='' spec=0001
on exitFrame
  global gother
  put gother into member "gother"
  if gother = 1 then
    set gother = 2
    put gother into field "gother"
  else
    if gother = 2 then
      set gother = 2
      put gother into field "gother"
    end if
  end if
end

-- ===== member 56 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

