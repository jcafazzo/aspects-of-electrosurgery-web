-- ===== member 37 [script] name='' spec=0003
on startMovie
  put "0" into field "Time"
  put "0" into field "Time2"
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with j = 13 to 15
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

-- ===== member 38 [script] name='' spec=0003
on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = variable + 1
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
    set variable = variable - 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-- ===== member 39 [script] name='' spec=0001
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

-- ===== member 40 [script] name='' spec=0001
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

-- ===== member 41 [script] name='' spec=0001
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

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  puppetsprite 1,true
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 44 [script] name='' spec=0001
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

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame 
end

-- ===== member 46 [script] name='' spec=0001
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

-- ===== member 47 [script] name='' spec=0001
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

-- ===== member 48 [script] name='' spec=0001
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

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio17"
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio15"
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 54 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 55 [script] name='' spec=0001
on exitFrame
  go to frame 21
end

-- ===== member 59 [script] name='' spec=0003
on texthighlight
  
  if rollOver (26) then
    repeat while rollOver (26)
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "P2" into field "gGlossaryframe"
        put "Bio16" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  repeat with i = 27 to 28
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "V1" into field "gGlossaryframe"
          put "Bio16" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  repeat with i = 29 to 30
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "C7" into field "gGlossaryframe"
          put "Bio16" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  repeat with i = 31 to 32
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "E1" into field "gGlossaryframe"
          put "Bio16" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  
  
  
  
end

