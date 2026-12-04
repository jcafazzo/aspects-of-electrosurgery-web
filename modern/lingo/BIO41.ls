-- ===== member 24 [script] name='' spec=0003
on startMovie
  global gsafety, gother
  
  put gsafety into member "gsafety"
  if gsafety = 0 then
    set gsafety = 1
    put gsafety into field "gsafety"
  else
    if gsafety = 2 then
      set gsafety = 2
      put gsafety into field "gsafety"
    end if
  end if
  
  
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
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with j = 13 to 15
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

---------------------------------------------------------------------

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

---------------------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

---------------------------------------------------------------------

-- ===== member 25 [script] name='' spec=0001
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

-- ===== member 26 [script] name='' spec=0001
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

-- ===== member 27 [script] name='' spec=0001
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

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 29 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame 
end

-- ===== member 30 [script] name='' spec=0001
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

-- ===== member 31 [script] name='' spec=0001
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

-- ===== member 32 [script] name='' spec=0001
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

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio42"
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio39"
end

