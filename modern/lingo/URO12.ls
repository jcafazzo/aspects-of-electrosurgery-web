-- ===== member 22 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

-- ===== member 29 [script] name='' spec=0003
on startMovie 
  global gUrology 
  if gUrology = 0 then
    set gUrology = 1
  else
    if gUrology = 2 then
      set gUrology = 2
    end if
  end if
  put gUrology into field  "gUrology"
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 26 to 31
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

-- ===== member 30 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 16 to 3
  updateStage
  puppetSprite 16,FALSE
end

on mouseUp
  puppetSound 0
  go "menu"
end

-- ===== member 31 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 5
  updateStage
  puppetSprite 14,FALSE
end

on mouseUp
  puppetSound 0
  go "next"
end

-- ===== member 32 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to 1
  updateStage
  puppetSprite 15,FALSE
end

on mouseUp
  puppetSound 0
  go "last"
end

-- ===== member 33 [script] name='' spec=0003
on rewind theDVSprite
  set the movieRate of sprite theDVSprite =0
  set the movieRate of sprite 24 to 0
  set the movieTime of sprite 24 to 0
  updatestage
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  highlightmovie
  vcrbuttons
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 35 [script] name='' spec=0001
on exitFrame
  put "0" into field "Time"
  put "0" into field "Time2"
  puppetsound 0
  updatestage
end

-- ===== member 36 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1936 then
    go to frame 6
  end if
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  monitor
  vcrbuttons2
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 37 [script] name='' spec=0001
on exitFrame
  SetUpSprites [17,18,19,20,21]
  puppetSprite 24, true
end

-- ===== member 38 [script] name='' spec=0003
on rewindIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = 0
  updateStage
end

-- This handler stops a QT sprite if it's running and sets it to its 
-- beginning.
-- The movieRate is the playback speed of the sprite. 0 is stopped. 1 
-- is playing forward. -1 is playing in reverse.
-- The movieTime is the current time of a QT sprite. The movieTime is 
-- expressed in ticks.
----------

on stepBack theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp - 3
  updateStage
end

-- This handler stops a QT sprite if it's running.
-- This handler will move the movieTime of this movie back by 3 ticks each 
-- time it's executed.
----------

on stopIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

-- This handler stops the QT sprite if it's running.
----------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

-- This handler stops the QT sprite if it's running.
-- There is no real difference between pausing and stopping a QT sprite. 
-- The sprite will stay at its current movieTime until told to do 
-- something else.
----------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

-- This sets the QT sprite playing.
----------

on stepAhead theDVSprite
    set the movieRate of sprite theDVSprite = 0
    put the movieTime of sprite theDVSprite  into temp
    set the movieTIme of sprite theDVSprite = temp + 3
    updateStage
end

-- This handler stops a QT sprite if it's running.
-- This handler will move the movieTime of this movie forward by 3 ticks 
-- each time it's executed.
----------

on goToTheEnd theDVSprite
  put trackStopTime(sprite theDVSprite,1) into temp
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = temp
  updateStage
end

-- This handler stops the QT sprite if it's running. It finds the last tick 
-- in the movieTime of the sprite and then sets the movie to that point.

-- ===== member 39 [script] name='' spec=0003
on vcrbuttons
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = member 417
    repeat while rollOver (17)
      set the castnum of sprite 17 to variable
      if the mouseDown then
        set variable = member 418
        set the castnum of sprite 17 to variable
        stepAhead 24
        updatestage
      else
        set variable = member 417
        set the castnum of sprite 17 to variable
      end if
      updatestage
    end repeat
    set variable = member 416
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable2
    set variable2 = member 420
    repeat while rollOver (18)
      set the castnum of sprite 18 to variable2
      if the mouseDown then
        set variable2 = member 421
        set the castnum of sprite 18 to variable2
        pauseIt 24
        updatestage
      else
        set variable2 = member 420
        set the castnum of sprite 18 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 419
    set the castnum of sprite 18 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable3
    set variable3 = member 423
    repeat while rollOver (19)
      set the castnum of sprite 19 to variable3
      if the mouseDown then
        set variable3 = member 424
        set the castnum of sprite 19 to variable3
        playTheMovie 24
        updatestage
      else
        set variable3 = member 423
        set the castnum of sprite 19 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 422
    set the castnum of sprite 19 to variable3
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable4
    set variable4 = member 429
    repeat while rollOver (20)
      set the castnum of sprite 20 to variable4
      if the mouseDown then
        set variable4 = member 430
        set the castnum of sprite 20 to variable4
        stepBack 24
        
        updatestage
      else
        set variable4 = member 429
        set the castnum of sprite 20 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 428
    set the castnum of sprite 20 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable5
    set variable5 = member 426
    repeat while rollOver (21)
      set the castnum of sprite 21 to variable5
      if the mouseDown then
        set variable5 = member 427
        set the castnum of sprite 21 to variable5
        rewind 24
        updatestage
      else
        set variable5 = member 426
        set the castnum of sprite 21 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 425
    set the castnum of sprite 21 to variable5
    updatestage
  else
    nothing
  end if
end vcrbuttons

-- ===== member 40 [script] name='' spec=0003
on vcrbuttons2
  
  repeat with i = 17 to 21
    puppetSprite i, true
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = member 417
    repeat while rollOver (17)
      set the castnum of sprite 17 to variable
      movieTime
      if the mouseDown then
        set variable = member 418
        set the castnum of sprite 17 to variable
        stepAhead 24
        updatestage
      else
        set variable = member 417
        set the castnum of sprite 17 to variable
      end if
      updatestage
    end repeat
    set variable = member 416
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable2
    set variable2 = member 420
    repeat while rollOver (18)
      set the castnum of sprite 18 to variable2
      movieTime
      if the mouseDown then
        set variable2 = member 421
        set the castnum of sprite 18 to variable2
        pauseIt 24
        updatestage
      else
        set variable2 = member 420
        set the castnum of sprite 18 to variable2
      end if
      updatestage
    end repeat
    set variable2 = member 419
    set the castnum of sprite 18 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable3
    set variable3 = member 423
    repeat while rollOver (19)
      set the castnum of sprite 19 to variable3
      movieTime
      if the mouseDown then
        set variable3 = member 424
        set the castnum of sprite 19 to variable3
        playTheMovie 24
        updatestage
      else
        set variable3 = member 423
        set the castnum of sprite 19 to variable3
        updatestage
      end if
    end repeat
    set variable3 = member 422
    set the castnum of sprite 19 to variable3
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable4
    set variable4 = member 429
    repeat while rollOver (20)
      set the castnum of sprite 20 to variable4
      movieTime
      if the mouseDown then
        set variable4 = member 430
        set the castnum of sprite 20 to variable4
        stepBack 24
        
        updatestage
      else
        set variable4 = member 429
        set the castnum of sprite 20 to variable4
      end if
      updatestage
    end repeat
    set variable4 = member 428
    set the castnum of sprite 20 to variable4
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable5
    set variable5 = member 426
    repeat while rollOver (21)
      set the castnum of sprite 21 to variable5
      movieTime
      if the mouseDown then
        set variable5 = member 427
        set the castnum of sprite 21 to variable5
        rewind 24
        updatestage
      else
        set variable5 = member 426
        set the castnum of sprite 21 to variable5
      end if
      updatestage
    end repeat
    set variable5 = member 425
    set the castnum of sprite 21 to variable5
    updatestage
  else
    nothing
  end if
end vcrbuttons2

-- ===== member 41 [script] name='' spec=0003
on monitor
  if field "Time" = 1936 then
    put 1936 into field "Time2"
  end if
end monitor

-- ===== member 42 [script] name='hightlight' spec=0003
on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 978
    set the castnum of sprite 48 to variable
    puppetsound 0
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go "menu"
        abort
      end if
      updatestage
    end repeat
    set variable = member 1936
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound  "CLICK.wav"
        repeat while the stillDown
          nothing
        end repeat
        go "last"
        abort
      end if
      updatestage
    end repeat
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
    puppetsound 0
  else
    nothing
  end if
end highlight

-- ===== member 43 [script] name='' spec=0003
on highlightmovie
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetsound 0
          updatestage
          go "next"
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 978
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetSound "CLICK.wav"
          updateStage
          go to frame 35 of movie "menu"
          abort
        end if
      end if
      updatestage
    end repeat
    set variable = member 1936
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound  "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetSound 0
          updateStage
         go "last"
          abort
        end if
      end if
      updatestage
    end repeat
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlightmovie

-- ===== member 44 [script] name='' spec=0003
on movieTime 
  if the movieTime of sprite 24 = 1936 then
    put "1936" into field "Time2"
    abort
  end if
end

-- ===== member 45 [script] name='' spec=0003
on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

on roller spriteList,briteList,dullList,clickOnList
  repeat with n = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,n)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(briteList,n)
    else
      set the member of sprite thisSprite = getAt(dullList,n)
    end if
    if thisSprite = the clickOn then 
      set the member of sprite thisSprite = getAt(clickOnList,n)
    end if
  end repeat
end
-- This handler is incidental to the example. 
-- It controls the highlighting in the button bar.
-- There are 3 lists. The first is a sprite list for the rollOver test. The second list are the cast members in their highlighted state. The third list are the unhighlighted cast members.
-- The handler sets a sprite to the highlighted cast member as the mouse rolls over it. If the sprite is clicked on it will stay hightlighted until another sprite is clicked on.

-- ===== member 46 [script] name='' spec=0003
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

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,1936,978]
  updatestage
end

-- ===== member 48 [script] name='' spec=0003
on highlight2
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          puppetSound "CLICK.wav"
          updateStage
          go  "last"
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 978
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  
  
  
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          puppetSound "CLICK.wav"
          updateStage
          go to frame 35 of movie "menu"
          abort
        end if
      end if
      updatestage
    end repeat
    set variable = member 1936
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          puppetSound  "CLICK.wav"
          updateStage
          go to marker(-1)
        end if
      end if
      updatestage
    end repeat
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight2

-- ===== member 49 [script] name='' spec=0003
on highlightmovie2
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetsound 0
          updatestage
          go  "next"
        end if
      end if
      updatestage 
    end repeat
    set variable = member 978
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetSound "CLICK.wav"
          updateStage
          go to frame 35 of movie "menu"
          abort
        end if
      end if
      updatestage
    end repeat
    set variable = member 1936
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound  "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          pauseIt 24
          endSetUpSprites [17,18,19,20,21]
          puppetSound 0
          updateStage
          go to frame 7 of movie "clinas1h"
          abort
        end if
      end if
      updatestage
    end repeat
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlightmovie2

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Uro13"
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame 
  go to frame 3
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Uro11"
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  go to frame 12
end

-- ===== member 54 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 58 [script] name='' spec=0003
on texthighlight
  if rollOver (26) then
    repeat while rollOver (26)
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "L1" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "D2" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "C7" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "D3" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "S1" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "A1" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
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
        put "F1" into field "gGlossaryframe"
        put "Uro12" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
end


on puppet 
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end

-- ===== member 59 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame
end

