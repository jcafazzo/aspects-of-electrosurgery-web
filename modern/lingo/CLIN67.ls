-- ===== member 39 [script] name='' spec=0003
on startMovie 
  global gunique
  
  put "0" into field "Time"
  put "0" into field "Time2"
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  put gunique into field "gunique"
  if  gunique = 0 then
    set gunique = 1
  else
    if  gunique = 2 then
      set gunique = 2
    end if
  end if
  
  
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end


------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

------------------------------------------------------------

on goToTheEnd theDVSprite
  put trackStopTime(sprite theDVSprite,1) into temp
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = temp
  updateStage
end

------------------------------------------------------------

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

------------------------------------------------------------------

on monitor
  if field "Time" = 1498 then
    put 1498 into field "Time2"
  end if
end monitor

------------------------------------------------------------------

on movieTime 
  if the movieTime of sprite 24 = 1498 then
    put "1498" into field "Time2"
    abort
  end if
end

------------------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

------------------------------------------------------------

on stepAhead theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp + 3
  updateStage
end

------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

------------------------------------------------------------

on rewindIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = 0
  updateStage
end

------------------------------------------------------------

on rewind theDVSprite
  set the movieRate of sprite theDVSprite =0
  set the movieRate of sprite 24 to 0
  set the movieTime of sprite 24 to 0
  updatestage
end

------------------------------------------------------------

on stepBack theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp - 3
  updateStage
end

------------------------------------------------------------

on stopIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------------

on vcrbuttons
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = member 14
    repeat while rollOver (17)
      movieTime 
      set the cursor of sprite (17) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 17 to variable
      if the mouseDown then
        set variable = member 15
        set the castnum of sprite 17 to variable
        stepAhead 24
        updatestage
      else
        set variable = member 14
        set the castnum of sprite 17 to variable
      end if
      updatestage
    end repeat
    set variable = member 13
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    set variable = member 17
    repeat while rollOver (18)
      movieTime 
      set the cursor of sprite (18) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 18 to variable
        pauseIt 24
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 18 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 18 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable
    set variable = member 20
    repeat while rollOver (19)
      movieTime 
      set the cursor of sprite (19) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 19 to variable
      if the mouseDown then
        set variable = member 21
        set the castnum of sprite 19 to variable
        playTheMovie 24
        updatestage
      else
        set variable = member 20
        set the castnum of sprite 19 to variable
        updatestage
      end if
    end repeat
    set variable = member 19
    set the castnum of sprite 19 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    set variable = member 26
    repeat while rollOver (20)
      movieTime 
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable
      if the mouseDown then
        set variable = member 27
        set the castnum of sprite 20 to variable
        stepBack 24
        updatestage
      else
        set variable = member 26
        set the castnum of sprite 20 to variable
      end if
      updatestage
    end repeat
    set variable = member 25
    set the castnum of sprite 20 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable
    set variable = member 23
    repeat while rollOver (21)
      movieTime 
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable
      if the mouseDown then
        set variable = member 24
        set the castnum of sprite 21 to variable
        rewind 24
        updatestage
      else
        set variable = member 23
        set the castnum of sprite 21 to variable
      end if
      updatestage
    end repeat
    set variable = member 22
    set the castnum of sprite 21 to variable
    updatestage
  else
    nothing
  end if
end vcrbuttons  

------------------------------------------------------------------

on vcrbuttons2
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = member 14
    repeat while rollOver (17)
      set the cursor of sprite (17) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 17 to variable
      if the mouseDown then
        set variable = member 15
        set the castnum of sprite 17 to variable
        stepAhead 24
        updatestage
      else
        set variable = member 14
        set the castnum of sprite 17 to variable
      end if
      updatestage
    end repeat
    set variable = member 13
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    set variable = member 17
    repeat while rollOver (18)
      set the cursor of sprite (18) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 18 to variable
        pauseIt 24
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 18 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 18 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable
    set variable = member 20
    repeat while rollOver (19)
      set the cursor of sprite (19) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 19 to variable
      if the mouseDown then
        set variable = member 21
        set the castnum of sprite 19 to variable
        playTheMovie 24
        updatestage
      else
        set variable = member 20
        set the castnum of sprite 19 to variable
        updatestage
      end if
    end repeat
    set variable = member 19
    set the castnum of sprite 19 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    set variable = member 26
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable
      if the mouseDown then
        set variable = member 27
        set the castnum of sprite 20 to variable
        stepBack 24
        updatestage
      else
        set variable = member 26
        set the castnum of sprite 20 to variable
      end if
      updatestage
    end repeat
    set variable = member 25
    set the castnum of sprite 20 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable
    set variable = member 23
    repeat while rollOver (21)
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable
      if the mouseDown then
        set variable = member 24
        set the castnum of sprite 21 to variable
        rewind 24
        updatestage
      else
        set variable = member 23
        set the castnum of sprite 21 to variable
      end if
      updatestage
    end repeat
    set variable = member 22
    set the castnum of sprite 21 to variable
    updatestage
  else
    nothing
  end if
end vcrbuttons2

-- ===== member 40 [script] name='' spec=0001
on mouseDown
  pauseIt 24
  endSetUpSprites [17,18,19,20,21]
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

-- ===== member 41 [script] name='' spec=0001
on mouseDown
  pauseIt 24
  endSetUpSprites [17,18,19,20,21]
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

-- ===== member 42 [script] name='' spec=0001
on mouseDown
  pauseIt 24
  endSetUpSprites [17,18,19,20,21]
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
  go "next"
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  highlight
  vcrbuttons2
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1498 then
    go to frame 6
  end if
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  monitor
  vcrbuttons
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  SetUpSprites [17,18,19,20,21]
  puppetSprite 24, true
end

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,1936,978]
  updatestage
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  global gunique
  put gunique into field "gunique"
  if  gunique = 1 then
    set gunique = 2
  else
    if  gunique = 2 then
      set gunique = 2
    end if
  end if
  go to frame 1 of movie "clin68"
end

-- ===== member 48 [script] name='' spec=0001
on exitFrame 
  go to frame 3
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin66"
end

-- ===== member 50 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

