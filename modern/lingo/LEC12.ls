-- ===== member 26 [script] name='' spec=0003
on startMovie
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 19 to 19
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 32 to 32
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  
  repeat with i = 27 to 27
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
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
  
  if rollOver (42) then
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "V1" into field "gGlossaryframe"
        put "lec1" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec1" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
end

----------------------------------------------------------------

-- ===== member 27 [script] name='' spec=0001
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

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec2"
end

-- ===== member 29 [script] name='' spec=0001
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

-- ===== member 30 [script] name='' spec=0001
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

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  go to frame 37
end

-- ===== member 32 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 33 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  highlight
  charthighlight2
  charthighlight3
  charthighlight4
  updatestage
  go the frame
end

-- ===== member 39 [script] name='' spec=0003
on charthighlight2
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 20 into variable2
    put the castnum of sprite 21 into variable3
    set variable = member 993
    set variable1 = member 995
    set variable2 = member 989
    set variable3 = member 991
    repeat while rollOver (18)
      set the cursor of sprite (18) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      set the castnum of sprite 19 to variable1
      set the castnum of sprite 20 to variable2
      set the castnum of sprite 21 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 992
    set variable1 = member 994
    set variable2 = member 988
    set variable3 = member 990
    set the castnum of sprite 18 to variable
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 20 to variable2
    set the castnum of sprite 21 to variable3 
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 18 into variable
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 20 into variable2
    put the castnum of sprite 21 into variable3
    set variable = member 993
    set variable1 = member 995
    set variable2 = member 989
    set variable3 = member 991
    repeat while rollOver (19)
      set the cursor of sprite (19) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      set the castnum of sprite 19 to variable1
      set the castnum of sprite 20 to variable2
      set the castnum of sprite 21 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        puppet
        put "V1" into field "gGlossaryframe"
        put "lec12" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    set variable = member 992
    set variable1 = member 994
    set variable2 = member 988
    set variable3 = member 990
    set the castnum of sprite 18 to variable
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 20 to variable2
    set the castnum of sprite 21 to variable3 
    updatestage
  else
    nothing
  end if
  
  if rollOver (20) then
    put the castnum of sprite 18 into variable
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 20 into variable2
    put the castnum of sprite 21 into variable3
    set variable = member 993
    set variable1 = member 995
    set variable2 = member 989
    set variable3 = member 991
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      set the castnum of sprite 19 to variable1
      set the castnum of sprite 20 to variable2
      set the castnum of sprite 21 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 992
    set variable1 = member 994
    set variable2 = member 988
    set variable3 = member 990
    set the castnum of sprite 18 to variable
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 20 to variable2
    set the castnum of sprite 21 to variable3 
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 18 into variable
    put the castnum of sprite 19 into variable1
    put the castnum of sprite 20 into variable2
    put the castnum of sprite 21 into variable3
    set variable = member 993
    set variable1 = member 995
    set variable2 = member 989
    set variable3 = member 991
    repeat while rollOver (21)
        set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      set the castnum of sprite 19 to variable1
      set the castnum of sprite 20 to variable2
      set the castnum of sprite 21 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 992
    set variable1 = member 994
    set variable2 = member 988
    set variable3 = member 990
    set the castnum of sprite 18 to variable
    set the castnum of sprite 19 to variable1
    set the castnum of sprite 20 to variable2
    set the castnum of sprite 21 to variable3 
    updatestage
  else
    nothing
  end if
end



---------------------------------------------

-- ===== member 40 [script] name='' spec=0003
on charthighlight3
  if rollOver (26) then
    put the castnum of sprite 26 into variable
    put the castnum of sprite 27 into variable1
    put the castnum of sprite 28 into variable2
    put the castnum of sprite 29 into variable3
    set variable = member 965
    set variable1 = member 967
    set variable2 = member 961
    set variable3 = member 963
    repeat while rollOver (26)
      set the cursor of sprite (26) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 26 to variable
      set the castnum of sprite 27 to variable1
      set the castnum of sprite 28 to variable2
      set the castnum of sprite 29 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 964
    set variable1 = member 966
    set variable2 = member 960
    set variable3 = member 962
    set the castnum of sprite 26 to variable
    set the castnum of sprite 27 to variable1
    set the castnum of sprite 28 to variable2
    set the castnum of sprite 29 to variable3 
    updatestage
  else
    nothing
  end if
  
  if rollOver (27) then
    put the castnum of sprite 26 into variable
    put the castnum of sprite 27 into variable1
    put the castnum of sprite 28 into variable2
    put the castnum of sprite 29 into variable3
    set variable = member 965
    set variable1 = member 967
    set variable2 = member 961
    set variable3 = member 963
    repeat while rollOver (27)
      set the cursor of sprite (27) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 26 to variable
      set the castnum of sprite 27 to variable1
      set the castnum of sprite 28 to variable2
      set the castnum of sprite 29 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        puppet
        put "R1" into field "gGlossaryframe"
        put "lec12" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    set variable = member 964
    set variable1 = member 966
    set variable2 = member 960
    set variable3 = member 962
    set the castnum of sprite 26 to variable
    set the castnum of sprite 27 to variable1
    set the castnum of sprite 28 to variable2
    set the castnum of sprite 29 to variable3 
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (28) then
    put the castnum of sprite 26 into variable
    put the castnum of sprite 27 into variable1
    put the castnum of sprite 28 into variable2
    put the castnum of sprite 29 into variable3
    set variable = member 965
    set variable1 = member 967
    set variable2 = member 961
    set variable3 = member 963
    repeat while rollOver (28)
      set the cursor of sprite (28) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 26 to variable
      set the castnum of sprite 27 to variable1
      set the castnum of sprite 28 to variable2
      set the castnum of sprite 29 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 964
    set variable1 = member 966
    set variable2 = member 960
    set variable3 = member 962
    set the castnum of sprite 26 to variable
    set the castnum of sprite 27 to variable1
    set the castnum of sprite 28 to variable2
    set the castnum of sprite 29 to variable3 
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (29) then
    put the castnum of sprite 26 into variable
    put the castnum of sprite 27 into variable1
    put the castnum of sprite 28 into variable2
    put the castnum of sprite 29 into variable3
    set variable = member 965
    set variable1 = member 967
    set variable2 = member 961
    set variable3 = member 963
    repeat while rollOver (29)
      set the cursor of sprite (29) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 26 to variable
      set the castnum of sprite 27 to variable1
      set the castnum of sprite 28 to variable2
      set the castnum of sprite 29 to variable3 
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 964
    set variable1 = member 966
    set variable2 = member 960
    set variable3 = member 962
    set the castnum of sprite 26 to variable
    set the castnum of sprite 27 to variable1
    set the castnum of sprite 28 to variable2
    set the castnum of sprite 29 to variable3 
    updatestage
  else
    nothing
  end if
end

-- ===== member 41 [script] name='' spec=0003
on charthighlight4
  
  if rollOver (31) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (31)
      set the cursor of sprite (31) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
  
  if rollOver (32) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (32)
      set the cursor of sprite (32) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec12" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
  
  if rollOver (33) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (33)
      set the cursor of sprite (33) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
  
  if rollOver (34) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (34)
      set the cursor of sprite (34) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
  
  if rollOver (35) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (35)
      set the cursor of sprite (35) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
  
  if rollOver (36) then
    put the castnum of sprite 31 into variable
    put the castnum of sprite 32 into variable1
    put the castnum of sprite 33 into variable2
    put the castnum of sprite 34 into variable3
    put the castnum of sprite 35 into variable4
    put the castnum of sprite 36 into variable5
    set variable = member 940
    set variable1 = member 938
    set variable2 = member 933
    set variable3 = member 933
    set variable4 = member 935
    set variable5 = member 935
    repeat while rollOver (36)
      set the cursor of sprite (36) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      set the castnum of sprite 32 to variable1
      set the castnum of sprite 6 to variable2
      set the castnum of sprite 6 to variable3 
      set the castnum of sprite 7 to variable4 
      set the castnum of sprite 7 to variable5
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
      end if
      updatestage
    end repeat
    set variable = member 939
    set variable1 = member 937
    set variable2 = member 932
    set variable3 = member 932
    set variable4 = member 934
    set variable5 = member 934
    set the castnum of sprite 31 to variable
    set the castnum of sprite 32 to variable1
    set the castnum of sprite 6 to variable2
    set the castnum of sprite 6 to variable3 
    set the castnum of sprite 7 to variable4 
    set the castnum of sprite 7 to variable5
    updatestage
  else
    nothing
  end if
end highlight4

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  go to frame 8
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec11"
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  global gana
  put gana into field "gana"
  if gana = 1 then
    set gana = 2
  else
    if gana = 2 then
      set gana = 2 
    end if
  end if
  go to frame 1 of movie "lec13"
end

