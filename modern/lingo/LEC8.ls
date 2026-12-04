-- ===== member 49 [script] name='' spec=0001
on mouseDown
  puppetSprite 45,TRUE
  set the castNum of sprite 45 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 45 to 11
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 50 [script] name='' spec=0001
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

-- ===== member 51 [script] name='' spec=0001
on mouseDown
  puppetSprite 44,TRUE
  set the castNum of sprite 44 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 44 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 52 [script] name='' spec=0001
on mouseDown
  puppetSprite 43,TRUE
  set the castNum of sprite 43 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 43 to 8
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 54 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 55 [script] name='' spec=0003
on startMovie
  global gana
  put gana into field "gana"
  if gana = 0 then
    set gana = 1
  else
    if gana = 2 then
      set gana = 2 
    end if
  end if
  
  repeat with i = 13 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 43 to 48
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
        puppet
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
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
  repeat with i = 1 to 11
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  repeat with i = 13 to 48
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
  
  if rollOver (42) then
    abort
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "C4" into field "gGlossaryframe"
        put "lec8" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  ----------------------------------------------------------------

-- ===== member 56 [script] name='' spec=0003
on circulation
  if rollOver (13) then
    put the castnum of sprite 21 into variable
    put the castnum of sprite 22 into variable1
    set variable = member 990
    set variable1 = member 992
    repeat while rollOver (13)
      set the castnum of sprite 21 to variable
      set the castnum of sprite 22 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 987
    set variable1 = member 991
    set the castnum of sprite 21 to variable
    set the castnum of sprite 22 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (14) then
    put the castnum of sprite 21 into variable
    put the castnum of sprite 26 into variable1
    set variable = member 989
    set variable1 = member 994
    repeat while rollOver (14)
      set the castnum of sprite 21 to variable
      set the castnum of sprite 26 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 987
    set variable1 = member 993
    set the castnum of sprite 21 to variable
    set the castnum of sprite 26 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (15) then
    put the castnum of sprite 21 into variable
    put the castnum of sprite 26 into variable1
    set variable = member 989
    set variable1 = member 994
    repeat while rollOver (15)
      set the castnum of sprite 21 to variable
      set the castnum of sprite 26 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 987
    set variable1 = member 993
    set the castnum of sprite 21 to variable
    set the castnum of sprite 26 to variable1
    updatestage
  else
    nothing
  end if
  
  if rollOver (16) then
    put the castnum of sprite 21 into variable
    put the castnum of sprite 24 into variable1
    set variable = member 988
    set variable1 = member 996
    repeat while rollOver (16)
      set the castnum of sprite 21 to variable
      set the castnum of sprite 24 to variable1
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 987
    set variable1 = member 995
    set the castnum of sprite 21 to variable
    set the castnum of sprite 24 to variable1
    updatestage
  else
    nothing
  end if
end circulation

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  circulation 
  go the frame
end

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  go to frame 4 of movie "lec7"
end

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  go to frame 9
end

-- ===== member 62 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec9"
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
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
        puppet
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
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
    abort
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        go "last"
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (42) then
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        put "C4" into field "gGlossaryframe"
        put "lec8" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  go to frame 10
end

