-- ===== member 15 [script] name='' spec=0003
on StartMovie 
  repeat with ss = 43 to 48
    set the cursor of sprite (ss) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

----------------------------------------------------------------------

on highlight
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = variable + 1
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 15
        abort
      end if
      updatestage 
    end repeat
    set variable = variable + 0
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 25
        abort
      end if
      updatestage 
    end repeat
    set variable = variable + 0
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
end highlight

----------------------------------------------------------------------

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 22 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "int1"
end

-- ===== member 23 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "Aes1a"
end

-- ===== member 25 [script] name='' spec=0003
on startMovie 
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
end


on puppet 
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

-- ===== member 26 [script] name='' spec=0001
on mouseDown
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go to frame 12
end

-- ===== member 27 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 1 of movie "Aes2"
  else
    go to frame 1 of movie "macaes2"
  end if
end

-- ===== member 28 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

