-- ===== member 63 [script] name='' spec=0003
on startMovie
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 43 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  set the puppet of sprite (2) to true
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

on buttons
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    set variable = member 14
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable
      if the mouseDown then
          puppetsound "down"
        repeat while the stillDown
          set variable = member 15
          set the castnum of sprite 20 to variable
          global nwidth
          set nwidth = nwidth + 60
          if nwidth>2500 then set nwidth = 2500
          scale
          updateStage
        end repeat
        abort
      end if
      updatestage 
    end repeat
    set variable = member 13
    set the castnum of sprite 20 to variable
    updatestage
  else
    nothing
  end if 
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable
    set variable = member 17
    repeat while rollOver (21)
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable
      if the mouseDown then
        puppetsound "down"
        repeat while the stillDown
          set variable = member 18
          set the castnum of sprite 21 to variable
          global nheight
          set nheight = nheight - 20
          if nheight<10 then set nheight = 10
          scale
          updateStage
        end repeat
        abort
      end if
      updatestage 
    end repeat
    set variable = member 16
    set the castnum of sprite 21 to variable
    updatestage
  else
    nothing
  end if 
  
  if rollOver (22) then
    put the castnum of sprite 22 into variable
    set variable = member 20
    repeat while rollOver (22)
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 22 to variable
      if the mouseDown then
        puppetsound "up"
        repeat while the stillDown
          set variable = member 21
          set the castnum of sprite 22 to variable
          global nheight
          set nheight = nheight + 20
          if nheight>240 then set nheight = 240
          scale
        end repeat
        abort
      end if
      updatestage 
    end repeat
    set variable = member 19
    set the castnum of sprite 22 to variable
    updatestage
  else
    nothing
  end if 
  
  
  if rollOver (23) then
    put the castnum of sprite 23 into variable
    set variable = member 23
    repeat while rollOver (23)
      set the cursor of sprite (23) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 23 to variable
      if the mouseDown then
        puppetsound "up"
        repeat while the stillDown
          set variable = member 24
          set the castnum of sprite 23 to variable
          global nwidth
          set nwidth = nwidth - 60
          if nwidth<280 then set nwidth = 280
          scale
        end repeat
        abort
      end if
      updatestage 
    end repeat
    set variable = member 22
    set the castnum of sprite 23 to variable
    updatestage
  else
    nothing
  end if 
  
  if rollOver (24) then
    put the castnum of sprite 24 into variable
    set variable = member 26
    repeat while rollOver (24)
      set the cursor of sprite (24) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 24 to variable
      if the mouseDown then
        puppetsound "down"
        repeat while the stillDown
          set variable = member 27
          set the castnum of sprite 24 to variable
          global nwidth
          global nheight, nwidth
          set nheight = 140
          set nwidth =800
          scale
        end repeat
        abort
      end if
      updatestage 
    end repeat
    set variable = member 22
    set the castnum of sprite 24 to variable
    updatestage
  else
    nothing
  end if 
  
end buttons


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
on scale
  global nheight, nwidth
  if nheight <> the height of sprite 2 or nwidth <> the width of sprite 2 then
    set the height of sprite 2 to nheight
    set the width of sprite 2 to nwidth
    updateStage
  end if
end idle
----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------
on texthighlight
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "S2" into field "gGlossaryframe"
        put "lec39" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  repeat with t = 44 to 45
    if rollOver (t) then
      repeat while rollOver (t)
        set the cursor of sprite (t) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "W1" into field "gGlossaryframe"
          put "lec39" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
      end repeat
    end if
  end repeat
  
end

----------------------------------------------------------------

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec40"
end

-- ===== member 67 [script] name='' spec=0001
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

-- ===== member 68 [script] name='' spec=0001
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

-- ===== member 69 [script] name='' spec=0001
on exitFrame
  go to frame 13
end

-- ===== member 70 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 71 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 72 [script] name='' spec=0001
on exitFrame
  go to frame 100 of movie "lec38"
end

-- ===== member 73 [script] name='' spec=0001
on exitFrame
  go to frame 13
end

-- ===== member 74 [script] name='' spec=0001
on exitFrame
  buttons
  texthighlight
  highlight
  updatestage
  go the frame
end

-- ===== member 75 [script] name='' spec=0001
on mousedown
  go to frame 9
end

-- ===== member 79 [script] name='' spec=0001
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

-- ===== member 80 [script] name='' spec=0001
on exitFrame
  set the puppet of sprite 2 to true
  global nwidth
  global nheight, nwidth
  set nheight = 140
  set nwidth =800
  scale
end

