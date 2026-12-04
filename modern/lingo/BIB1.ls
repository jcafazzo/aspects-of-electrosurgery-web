-- ===== member 19 [script] name='' spec=0001
on exitFrame
  repeat with i = 7 to 7
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  highlight
  updatestage
  go the frame
end

-- ===== member 20 [script] name='' spec=0003
on highlight
  repeat with i = 47 to 48
    if rollOver (i) then
      put the castnum of sprite 47 into variable
      set variable = member 2
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
        set the castnum of sprite 47 to variable
        if the mouseDown then
          repeat while the stillDown
            nothing
          end repeat
          go "quit"
          abort
        end if
        updatestage 
      end repeat
      set variable = member 1
      set the castnum of sprite 47 to variable
      updatestage
    else
      nothing
    end if
  end repeat
end highlight

-- ===== member 21 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "credits"
end

-- ===== member 22 [script] name='' spec=0001
on exitFrame
  clearglobals
end

