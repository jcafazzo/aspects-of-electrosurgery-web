-- ===== member 42 [script] name='' spec=0003
on startMovie
  
  repeat with i = 21 to 21
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 27 to 27
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
 updatestage
end startmovie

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
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec6" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (45) then
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec6" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  ----------------------------------------------------------------

-- ===== member 43 [script] name='' spec=0001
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

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  global gohms
  put gohms into member "gohms"
  if gohms = 1 then
    set gohms = 2
    put gohms into field "gohms"
  else
    if gohms = 2 then
      set gohms = 2
      put gohms into field "gohms"
    end if
  end if
  go to frame 1 of movie "lec8"
end

-- ===== member 45 [script] name='' spec=0001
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

-- ===== member 46 [script] name='' spec=0001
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

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  go to frame 37
end

-- ===== member 48 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  go to frame 27 of movie "lecb"
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  go to frame 5
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  go "next"
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 54 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

