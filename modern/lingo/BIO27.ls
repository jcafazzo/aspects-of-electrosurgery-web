-- ===== member 46 [script] name='' spec=0003
on startMovie
   global gbasic
  
  put "0" into field "Time"
  put "0" into field "Time2"
  
  put gbasic into member "gbasic"
  if gbasic = 0 then
    set gbasic = 1
    put gbasic into field "gbasic"
  else
    if gbasic = 2 then
      set gbasic = 2
      put gbasic into field "gbasic"
    end if
  end if
  
  put "0" into field "Time"
  put "0" into field "Time2"
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with j = 13 to 15
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

----------------------------------------------------------------

on goToTheEnd theDVSprite
  put trackStopTime(sprite theDVSprite,1) into temp
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = temp
  updateStage
end

----------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

----------------------------------------------------------------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet


------------------------------------------------------

on rewindIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = 0
  updateStage
end

----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------
on stepAhead theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp + 3
  updateStage
end

----------------------------------------------------------------

on stepBack theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp - 3
  updateStage
end

----------------------------------------------------------------

on stopIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

----------------------------------------------------------------

on monitor
  if field "Time" = 1760 then
    put 1760 into field "Time2"
  end if
end monitor

------------------------------------------------------

on movieTime 
  if the movieTime of sprite 1 = 1760 then
    put "1760" into field "Time2"
    abort
  end if
end

------------------------------------------------------

on vcrbuttons
  repeat with i = 5 to 9
    puppetSprite i, true
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  if rollOver (5) then
    put the castnum of sprite 5 into variable
    set variable = member 17
    repeat while rollOver (5)
      movieTime
      set the castnum of sprite 5 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 5 to variable
        stepAhead 1
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 5 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (6) then
    put the castnum of sprite 6 into variable2
    set variable2 = member 20
    repeat while rollOver (6)
      movieTime
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable2 = member 21
        set the castnum of sprite 6 to variable2
        playTheMovie 1
        updatestage
      else
        set variable2 = member 20
        set the castnum of sprite 6 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 19
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable3
    set variable3 = member 23
    repeat while rollOver (7)
      movieTime
      set the castnum of sprite 7 to variable3
      if the mouseDown then
        set variable3 = member 24
        set the castnum of sprite 7 to variable3
        pauseIt 1 
        updatestage
      else
        set variable3 = member 23
        set the castnum of sprite 7 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 22
    set the castnum of sprite 7 to variable3
    updatestage
  else
    nothing
  end if
  
  if rollOver (8) then
    put the castnum of sprite 8 into variable4
    set variable4 = member 26
    repeat while rollOver (8)
      movieTime
      set the castnum of sprite 8 to variable4
      if the mouseDown then
        set variable4 = member 27
        set the castnum of sprite 8 to variable4
        stepBack 1
        updatestage
      else
        set variable4 = member 26
        set the castnum of sprite 8 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 25
    set the castnum of sprite 8 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    put the castnum of sprite 9 into variable5
    set variable5 = member 29
    repeat while rollOver (9)
      movieTime
      set the castnum of sprite 9 to variable5
      if the mouseDown then
        set variable5 = member 30
        set the castnum of sprite 9 to variable5
        rewindIt 1
        updatestage
      else
        set variable5 = member 29
        set the castnum of sprite 9 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 28
    set the castnum of sprite 9 to variable5
    updatestage
  else
    nothing
  end if
  
end vcrbuttons 

------------------------------------------------------

on vcrbuttons2
  repeat with i = 5 to 9
    puppetSprite i, true
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  if rollOver (5) then
    put the castnum of sprite 5 into variable
    set variable = member 17
    repeat while rollOver (5)
      set the castnum of sprite 5 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 5 to variable
        stepAhead 1
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 5 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 5 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (6) then
    put the castnum of sprite 6 into variable2
    set variable2 = member 20
    repeat while rollOver (6)
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable2 = member 21
        set the castnum of sprite 6 to variable2
        playTheMovie 1
        updatestage
      else
        set variable2 = member 20
        set the castnum of sprite 6 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 19
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable3
    set variable3 = member 23
    repeat while rollOver (7)
      set the castnum of sprite 7 to variable3
      if the mouseDown then
        set variable3 = member 24
        set the castnum of sprite 7 to variable3
        pauseIt 1 
        updatestage
      else
        set variable3 = member 23
        set the castnum of sprite 7 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 22
    set the castnum of sprite 7 to variable3
    updatestage
  else
    nothing
  end if
  
  if rollOver (8) then
    put the castnum of sprite 8 into variable4
    set variable4 = member 26
    repeat while rollOver (8)
      set the castnum of sprite 8 to variable4
      if the mouseDown then
        set variable4 = member 27
        set the castnum of sprite 8 to variable4
        stepBack 1
        updatestage
      else
        set variable4 = member 26
        set the castnum of sprite 8 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 25
    set the castnum of sprite 8 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    put the castnum of sprite 9 into variable5
    set variable5 = member 29
    repeat while rollOver (9)
      set the castnum of sprite 9 to variable5
      if the mouseDown then
        set variable5 = member 30
        set the castnum of sprite 9 to variable5
        rewindIt 1
        updatestage
      else
        set variable5 = member 29
        set the castnum of sprite 9 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 28
    set the castnum of sprite 9 to variable5
    updatestage
  else
    nothing
  end if
end vcrbuttons2

-- ===== member 47 [script] name='' spec=0003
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
        pauseIt 1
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
        pauseIt 1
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
        pauseIt 1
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

-- ===== member 48 [script] name='' spec=0001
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

-- ===== member 49 [script] name='' spec=0001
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

-- ===== member 50 [script] name='' spec=0001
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

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  puppetsprite 1,true
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1760 then
    go to the frame + 1
  end if
  put "Rate:"&&(the movieRate of sprite 1) into line 1 of text
  put "Time:"&&(the movieTime of sprite 1) into line 2 of text
  put "Volume:"&&(the volume of sprite 1) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 1 into field "Time"
  vcrbuttons
  monitor
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 54 [script] name='' spec=0001
on exitFrame
  vcrbuttons2
  texthighlight
  highlight
  updatestage
  go the frame 
end

-- ===== member 55 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 56 [script] name='' spec=0001
on exitFrame
  go to frame 8
end

-- ===== member 57 [script] name='' spec=0001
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

-- ===== member 58 [script] name='' spec=0001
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

-- ===== member 59 [script] name='' spec=0001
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

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio28"
end

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio26"
end

-- ===== member 62 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 64 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 65 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 66 [script] name='' spec=0003
on texthighlight
  
  if rollOver (26) then
    repeat while rollOver (26)
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "D3" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (27) then
    repeat while rollOver (27)
      set the cursor of sprite (27) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "D3" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (28) then
    repeat while rollOver (28)
      set the cursor of sprite (28) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "F1" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (29) then
    repeat while rollOver (29)
      set the cursor of sprite (29) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (30) then
    repeat while rollOver (30)
      set the cursor of sprite (30) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "A1" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (31) then
    repeat while rollOver (31)
      set the cursor of sprite (31) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "G1" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (32) then
    repeat while rollOver (32)
      set the cursor of sprite (32) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "D3" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (33) then
    repeat while rollOver (33)
      set the cursor of sprite (33) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "D3" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (34) then
    repeat while rollOver (34)
      set the cursor of sprite (34) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (35) then
    repeat while rollOver (35)
      set the cursor of sprite (35) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C8" into field "gGlossaryframe"
        put "Bio27" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
end

-- ===== member 83 [script] name='' spec=0001
on exitFrame
  puppetsprite 1, false
  setUpSprites [5,6,7,8,9]
end

