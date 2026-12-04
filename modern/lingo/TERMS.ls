-- ===== member 16 [script] name='' spec=0003
on startmovie
  global gmovie, gGlossaryframe, gReturnMovie, gReturnFrame
  put gGlossaryframe into field "gGlossaryframe"
  put gReturnMovie into field "gReturnMovie"
  put gReturnFrame into field "gReturnFrame"
  set gReturnFrame = field "gReturnFrame"
  set gReturnMovie = field "gReturnMovie"
  repeat with z = 5 to 6
    set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end  startmovie

-------------------------------------------------------------------

on highlight
  if rollOver (5) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (5)
      set the cursor of sprite (5) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 5 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "returnmovie"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (7) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        abort
      end if
      set the castnum of sprite 7 to variable
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
end highlight

-------------------------------------------------------------------


on highlight2
  if rollOver (5) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (5)
      set the cursor of sprite (5) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 5 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "returnmovie3"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        abort
      end if
      set the castnum of sprite 7 to variable
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
end highlight2

------------------------------------------------------------------


on highlight3
  if rollOver (5) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (5)
      set the cursor of sprite (5) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 5 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "returnmovie4"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 5 into variable
    set variable = member 3
    repeat while rollOver (7)
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        abort
      end if
      set the castnum of sprite 7 to variable
      updatestage 
    end repeat
    set variable = member 2
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
end highlight3

-------------------------------------------------------------------

-- ===== member 17 [script] name='' spec=0001
on exitFrame
  global gGlossaryframe
  set gGlossaryframe = field "gGlossaryframe"
  go to frame gGlossaryframe
end

-- ===== member 19 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  global gReturnMovie, gReturnFrame
  set gReturnFrame = field "gReturnFrame"
  set gReturnMovie = field "gReturnMovie"
  go to frame gReturnFrame of movie gReturnMovie
end

-- ===== member 21 [script] name='' spec=0001
on exitframe
  highlight
  updatestage
  go the frame
end

-- ===== member 22 [script] name='' spec=0001
on exitFrame
  global gReturnMovie, gReturnFrame
  set gReturnFrame = field "gReturnFrame"
  set gReturnMovie = field "gReturnMovie"
  go to frame gReturnFrame of movie gReturnMovie
end

-- ===== member 23 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin7" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 24 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin49" into field "gReturnMovie" 
  go to "returnmovie2"
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin17" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 26 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin82" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 27 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec44" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin87" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 29 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 35
  put "clin1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 30 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin5" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin81" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 32 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 3
  put "clin32" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "el13" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin9" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 35 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin28" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 36 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin64" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 37 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin14" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec16" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec30" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec51" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "Bio1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec1" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec25" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "Bio2" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin46" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 48 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec20" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin12" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "lec39" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "Bio3" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 52 [script] name='' spec=0001
on exitframe
  highlight2
  updatestage
  go the frame
end

-- ===== member 53 [script] name='' spec=0001
on exitframe
  highlight3
  updatestage
  go the frame
end

-- ===== member 54 [script] name='' spec=0001
on exitFrame
  global gReturnMovie2, gReturnFrame2
  put field "gReturnMovie" into  gReturnMovie2
  go to "Aes" of movie gReturnMovie2
end

-- ===== member 55 [script] name='' spec=0001
on exitFrame
  global gframe, gReturnMovie2
  put field "gReturnMovie" into  gReturnMovie2
  preload gReturnMovie2
  go to frame gframe of movie gReturnMovie2
end

-- ===== member 56 [script] name='' spec=0001
on exitFrame
  global gframe
  set gframe = 1
  put "clin8" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  global gframe,gThisIsThePowerSetting
  set gThisIsThePowerSetting = 1
  set gframe = 1
  put "lec21" into field "gReturnMovie"
  go to "returnmovie2"
end

-- ===== member 58 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

