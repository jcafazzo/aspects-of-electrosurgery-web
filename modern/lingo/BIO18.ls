-- ===== member 40 [script] name='' spec=0001
on exitFrame
  go to frame 22
end

-- ===== member 71 [script] name='' spec=0003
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
  if field "Time" = 1676 then
    put 1676 into field "Time2"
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

-- ===== member 72 [script] name='' spec=0003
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

-- ===== member 73 [script] name='' spec=0001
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

-- ===== member 74 [script] name='' spec=0001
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

-- ===== member 75 [script] name='' spec=0001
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

-- ===== member 76 [script] name='' spec=0001
on exitFrame
  puppetsprite 1,true
end

-- ===== member 77 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 78 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1676 then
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

-- ===== member 79 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame 
end

-- ===== member 80 [script] name='' spec=0001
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

-- ===== member 81 [script] name='' spec=0001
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

-- ===== member 82 [script] name='' spec=0001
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

-- ===== member 83 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio19"
end

-- ===== member 84 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio17"
end

-- ===== member 85 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame 
end

-- ===== member 86 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 90 [script] name='' spec=0003
on texthighlight
  repeat with i = 38 to 40
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "I1" into field "gGlossaryframe"
          put "Bio18" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  
  if rollOver (41) then
    repeat while rollOver (41)
      set the cursor of sprite (41) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C4" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (42) then
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "A1" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "E3" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "E3" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  repeat with ii = 44 to 45
    if rollOver (ii) then
      repeat while rollOver (ii)
        set the cursor of sprite (ii) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "V1" into field "gGlossaryframe"
          put "Bio18" into field "gReturnMovie"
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

