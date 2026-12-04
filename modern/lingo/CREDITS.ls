-- ===== member 20 [script] name='' spec=0003
on startmovie
  put "" into field "Time"
  put "" into field "Time2"
end

-----------------------------------------------------------

on highlight
  if rollOver (7) then
    put the castnum of sprite 7 into variable
    set variable = variable + 1
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 7 to variable
      if the mouseDown then
        pauseIt 3
        puppet
        repeat while the stillDown
          nothing
        end repeat
        go to frame 4
        abort
      end if
      updatestage 
    end repeat
    set variable = variable + 0
    set the castnum of sprite 7 to variable
    updatestage
  else
    nothing
  end if
  
  ----------------------------------------------------------------------
  
on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

----------------------------------------------------------------------

on monitor
  if field "Time" = 8464 then
    put 8464 into field "Time2"
  end if
end monitor

----------------------------------------------------------------------
on puppet
  repeat with i = 1 to 48
    set the puppet of sprite (i) = false
    updatestage
  end repeat
end puppet

-- ===== member 21 [script] name='' spec=0001
on exitframe
  quit
end

-- ===== member 22 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "Aes2"
end

-- ===== member 23 [script] name='' spec=0001
on mousedown
  pauseIt 3
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go "quit"
  abort
end

-- ===== member 24 [script] name='' spec=0001
on exitFrame
  go "quit"
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 8464 then
    go to frame 4
    abort
  end if
  
  put "Rate:"&&(the movieRate of sprite 3) into line 1 of text
  put "Time:"&&(the movieTime of sprite 3) into line 2 of text
  put "Volume:"&&(the volume of sprite 3) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 3 into field "Time"
  monitor 
  highlight
  puppetSprite 3, False
  updateStage
  go to the frame
end

