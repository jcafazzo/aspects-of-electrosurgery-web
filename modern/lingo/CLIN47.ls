-- ===== member 54 [script] name='' spec=0003
on startMovie
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 39 to 40
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  
  repeat with i = 47 to 47
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
end startMovie

--------------------------------------------------------------------------------

on highlight
  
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
        go to frame 24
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
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 45 to variable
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
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (44) then
    put the castnum of sprite 44 into variable
    set variable = variable + 1
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 44 to variable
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
    set the castnum of sprite 44 to variable
    updatestage
  else
    nothing
  end if
end highlight

-------------------------------------------------------------------------

on highlight2
  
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
        go  "next"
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
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 45 to variable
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
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (44) then
    put the castnum of sprite 44 into variable
    set variable = variable + 1
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 44 to variable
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
    set the castnum of sprite 44 to variable
    updatestage
  else
    nothing
  end if
end highlight2


-------------------------------------------------------------------------

on texthighlight
  repeat with i = 18 to 19
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          put "E2" into field "gGlossaryframe"
          put "clin47" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  if rollOver (20) then
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "D3" into field "gGlossaryframe"
        put "clin47" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
end texthighlight

-----------------------------------------------------------------

on locationH
  set the locH of sprite (the clickOn) to the mouseH + 250 
  updatestage
end locationH

-------------------------------------------------------------------------

on locationV
  set the locV of sprite (the clickOn) to the mouseV - 10
  updatestage
end on locationV

-------------------------------------------------------------------------

on watcher
  repeat with q = 4 to 6
    if sprite 47 intersects q then 
      go to frame 15
      
    end if
  end repeat
end watcher



-------------------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

-- ===== member 55 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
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

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 58 [script] name='' spec=0001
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

-- ===== member 59 [script] name='' spec=0001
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

-- ===== member 60 [script] name='' spec=0001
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

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  go to frame 21
end

-- ===== member 62 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin47a"
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin46"
end

-- ===== member 64 [script] name='' spec=0001
on exitframe
  go the frame
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go the frame
  else
    go to frame 41
  end if
  locationH
  locationV
  continue
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  --nohighlight
  -- locationH
  -- locationV
  if soundBusy(1) then 
    go the frame
  else
    go to frame 17
  end if
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  --nohighlight
  --locationH
  --locationV
  --continue
  if soundBusy(1) then 
    go the frame 
  else
    go to frame 19
  end if
end if
end

-- ===== member 68 [script] name='' spec=0001
on exitFrame
  --nohighlight
  --locationH
  --locationV
  --continue
  if soundBusy(1) then 
    go the frame 
  else
    go to frame 21
  end if
end if
end

-- ===== member 69 [script] name='' spec=0001
on exitframe
  watcher
  locationH
  locationV
  continue
end

-- ===== member 70 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  locationH
  locationV
  continue
  go the frame 
end

-- ===== member 71 [script] name='' spec=0001
on exitFrame
  highlight2
  locationH
  locationV
  go the frame
end

-- ===== member 84 [script] name='' spec=0001
on mousedown
  set the puppet of sprite (the clickOn) to true
  set the moveableSprite of sprite (the clickOn) to true
  set the locH of sprite (the clickOn) to the mouseH +250
  set the locV of sprite (the clickOn) to the mouseV -10
end

-- ===== member 85 [script] name='' spec=0001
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
  go to frame 26
end

-- ===== member 86 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  --locationH
  --locationV
  --continue
  go the frame 
end

-- ===== member 87 [script] name='' spec=0001
on exitframe
  locationH
  locationV
  continue
end

-- ===== member 88 [script] name='' spec=0003
on nohighlight
  
  if rollOver (14) then
    put the castnum of sprite 14 into variable
    repeat while rollOver (14)
      set the cursor of sprite (14) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        set variable = member 6
        set the castnum of sprite 14 to variable
        puppetSound  "CLICK.wav"
        updateStage
        go to frame 26
        abort
      end if
      updatestage
    end repeat
    set variable = member 5
    set the castnum of sprite 14 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (15) then
    put the castnum of sprite 15 into variable
    repeat while rollOver (15)
      set the cursor of sprite (15) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        set variable = member 2
        set the castnum of sprite 15 to variable
        puppetSound  "CLICK.wav"
        updateStage
        go "last"
        abort
      end if
      updatestage
    end repeat
    set variable = member 1
    set the castnum of sprite 15 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (16) then
    put the castnum of sprite 16 into variable
    repeat while rollOver (16)
      set the cursor of sprite (16) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        set variable = member 4
        set the castnum of sprite 16 to variable
        puppetSound  "CLICK.wav"
        updateStage
        go "menu"
        abort
      end if
      updatestage
    end repeat
    set variable = member 3
    set the castnum of sprite 16 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 91 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 92 [script] name='' spec=0001
on mousedown
  repeat while the stilldown
    set the puppet of sprite (the clickOn) to true
    set the moveableSprite of sprite (the clickOn) to true
    locationH
    locationV
    watcher
  end repeat
end

-- ===== member 94 [script] name='' spec=0001
on exitframe
  locationH
  locationV
  continue
  playsound 1
end

-- ===== member 95 [script] name='' spec=0001
on exitFrame
  go "next"
end

-- ===== member 96 [script] name='' spec=0001
on mouseDown
  go to frame 15
end

