-- ===== member 14 [script] name='' spec=0003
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

-- ===== member 19 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 21 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "macAes3"
end

-- ===== member 22 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "macAes2"
end

