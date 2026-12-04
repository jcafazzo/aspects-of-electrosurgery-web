-- ===== member 30 [script] name='' spec=0003
on startMovie

  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
end startMovie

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
  if rollOver (18) then
    repeat while rollOver (18)
      set the cursor of sprite (18) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "C9" into field "gGlossaryframe"
        put "clin4" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (19) then
    repeat while rollOver (19)
      set the cursor of sprite (19) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "W1" into field "gGlossaryframe"
        put "clin4" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (20) then
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "C8" into field "gGlossaryframe"
        put "clin4" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (21) then
    repeat while rollOver (21)
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "A1" into field "gGlossaryframe"
        put "clin4" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (22) then
    repeat while rollOver (22)
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "D1" into field "gGlossaryframe"
        put "clin4" into field "gReturnMovie"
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

-- ===== member 31 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

-- ===== member 32 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 34 [script] name='' spec=0001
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

-- ===== member 35 [script] name='' spec=0001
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

-- ===== member 36 [script] name='' spec=0001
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

-- ===== member 37 [script] name='' spec=0001
on exitFrame
  go to frame 18
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin5"
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin3"
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  global gcutting
  put gcutting into field "gcutting"
  if  gcutting = 2 then
    set gcutting = 3
    put gcutting into field "gcutting"
  end if
end

