-- ===== member 43 [script] name='' spec=0003
on startMovie
  global gcapat
  if gcapat = 1 then
    set gcapat = 2
    put gcapat into field "gcapat"
  else
    if gcapat = 2 then
      set gcapat = 2
      put gcapat into field "gcapat"
    end if
  end if
  put gcapat into member "gcapat"
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 42 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  put "0" into field "Time"
  put "0" into field "Time2"
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
end startmovie

----------------------------------------------------------------

on animationRoll spriteList,FirstList,SecondList
  repeat with SpriteSwitch = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,SpriteSwitch)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(FirstList,SpriteSwitch)
    else
      set the member of sprite thisSprite = getAt(SecondList,SpriteSwitch)
    end if
  end repeat
end 

----------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end endSetUpSprites spriteList

----------------------------------------------------------------

on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 6
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        pauseIt 7
        puppet
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 5
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 4
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        pauseIt 7
        puppet
        go  "menu"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 3
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 2
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        pauseIt 7
        puppet
        go "last"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight


----------------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------
on texthighlight
  repeat with t = 43 to 44
    if rollOver (t) then
      repeat while rollOver (t)
        set the cursor of sprite (t) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          pauseIt 7
          puppet
          put "C7" into field "gGlossaryframe"
          put "lec56" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
      end repeat
    end if
  end repeat
  
  if rollOver (45) then
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        pauseIt 7
        puppet
        put "F1" into field "gGlossaryframe"
        put "lec56" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  ----------------------------------------------------------------
on vcrbuttons
  
  repeat with i = 7 to 11
    puppetSprite i, true
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable
    set variable = member 17
    repeat while rollOver (7)
      movieTime 
      set the castnum of sprite 7 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 7 to variable
        stepAhead 6
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 7 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 7 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (8) then
    put the castnum of sprite 8 into variable2
    set variable2 = member 20
    repeat while rollOver (8)
      movieTime 
      set the castnum of sprite 8 to variable2
      if the mouseDown then
        set variable2 = member 21
        set the castnum of sprite 8 to variable2
        playTheMovie 6
        updatestage
      else
        set variable2 = member 20
        set the castnum of sprite 8 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 19
    set the castnum of sprite 8 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (9) then
    put the castnum of sprite 9 into variable3
    set variable3 = member 23
    repeat while rollOver (9)
      movieTime 
      set the castnum of sprite 9 to variable3
      if the mouseDown then
        set variable3 = member 24
        set the castnum of sprite 9 to variable3
        pauseIt 6
        updatestage
      else
        set variable3 = member 23
        set the castnum of sprite 9 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 22
    set the castnum of sprite 9 to variable3
    updatestage
  else
    nothing
  end if
  
  if rollOver (10) then
    put the castnum of sprite 10 into variable4
    set variable4 = member 26
    repeat while rollOver (10)
      movieTime 
      set the castnum of sprite 10 to variable4
      if the mouseDown then
        set variable4 = member 27
        set the castnum of sprite 10 to variable4
        stepBack 6
        updatestage
      else
        set variable4 = member 26
        set the castnum of sprite 10 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 25
    set the castnum of sprite 10 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (11) then
    put the castnum of sprite 11 into variable5
    set variable5 = member 29
    repeat while rollOver (11)
      movieTime 
      set the castnum of sprite 11 to variable5
      if the mouseDown then
        set variable5 = member 30
        set the castnum of sprite 11 to variable5
        rewindIt 6
        updatestage
      else
        set variable5 = member 29
        set the castnum of sprite 11 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 28
    set the castnum of sprite 11 to variable5
    updatestage
  else
    nothing
  end if
end vcrbuttons 

----------------------------------------------------------------

on vcrbuttons2
  repeat with i = 7 to 11
    puppetSprite i, true
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  if rollOver (7) then
    put the castnum of sprite 7 into variable
    set variable = member 17
    repeat while rollOver (7)
      set the castnum of sprite 7 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 7 to variable
        stepAhead 6
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 7 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 7 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (8) then
    put the castnum of sprite 8 into variable2
    set variable2 = member 20
    repeat while rollOver (8)
      set the castnum of sprite 8 to variable2
      if the mouseDown then
        set variable2 = member 21
        set the castnum of sprite 8 to variable2
        playTheMovie 6
        updatestage
      else
        set variable2 = member 20
        set the castnum of sprite 8 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 19
    set the castnum of sprite 8 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (9) then
    put the castnum of sprite 9 into variable3
    set variable3 = member 23
    repeat while rollOver (9)
      set the castnum of sprite 9 to variable3
      if the mouseDown then
        set variable3 = member 24
        set the castnum of sprite 9 to variable3
        pauseIt 6 
        updatestage
      else
        set variable3 = member 23
        set the castnum of sprite 9 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 22
    set the castnum of sprite 9 to variable3
    updatestage
  else
    nothing
  end if
  
  if rollOver (10) then
    put the castnum of sprite 10 into variable4
    set variable4 = member 26
    repeat while rollOver (10)
      set the castnum of sprite 10 to variable4
      if the mouseDown then
        set variable4 = member 27
        set the castnum of sprite 10 to variable4
        stepBack 6
        updatestage
      else
        set variable4 = member 26
        set the castnum of sprite 10 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 25
    set the castnum of sprite 10 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (11) then
    put the castnum of sprite 11 into variable5
    set variable5 = member 29
    repeat while rollOver (11)
      set the castnum of sprite 11 to variable5
      if the mouseDown then
        set variable5 = member 30
        set the castnum of sprite 11 to variable5
        rewindIt 6
        updatestage
      else
        set variable5 = member 29
        set the castnum of sprite 11 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 28
    set the castnum of sprite 11 to variable5
    updatestage
  else
    nothing
  end if
end vcrbuttons2  

----------------------------------------------------------------

on movieTime 
  if the movieTime of sprite 7 = 2238 then
    put "2238" into field "Time2"
    abort
  end if
end

------------------------------------------------------

on monitor
  if field "Time" = 2238 then
    put 2238 into field "Time2"
  end if
end monitor

------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------


on rewindIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = 0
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

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

----------------------------------------------------------------

on stepAhead theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp + 3
  updateStage
end

----------------------------------------------------------------

on goToTheEnd theDVSprite
  put trackStopTime(sprite theDVSprite,1) into temp
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = temp
  updateStage
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 45 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "quiz"
end

-- ===== member 47 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 48 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  go to frame 20
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 51 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  if field "Time2" = 2238 then
    go to frame 8
  else
   put "Rate:"&&(the movieRate of sprite 7) into line 1 of text
  put "Time:"&&(the movieTime of sprite 7) into line 2 of text
  put "Volume:"&&(the volume of sprite 7) into line 3 of text
    put text into member "vcrdata"
    put the movieTime of sprite 7 into field "Time"
    monitor
    go to the frame
    updateStage
    puppetSprite 7, False
    updateStage
  end if
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  put "Rate:"&&(the movieRate of sprite 7) into line 1 of text
  put "Time:"&&(the movieTime of sprite 7) into line 2 of text
  put "Volume:"&&(the volume of sprite 7) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 7 into field "Time"
  highlight
  texthighlight
  go to the frame
  puppetSprite 7, False
  updateStage
end

-- ===== member 54 [script] name='' spec=0001
on mouseDown
  pauseIt 7
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 55 [script] name='' spec=0001
on mouseDown
  pauseIt 7
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 56 [script] name='' spec=0001
on mouseDown
  pauseIt 7
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec55"
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  go to frame 8
end

