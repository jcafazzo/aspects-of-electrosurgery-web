-- ===== member 3 [script] name='' spec=0001
on exitFrame
  go to "next" of movie "Bio33"
end

-- ===== member 4 [script] name='' spec=0001
on exitFrame
  global gbasic
  put gbasic into member "gbasic"
  if gbasic = 1 then
    set gbasic = 2
    put gbasic into field "gbasic"
  else
    if gbasic = 2 then
      set gbasic = 2
      put gbasic into field "gbasic"
    end if
  end if
end

-- ===== member 6 [script] name='' spec=0003
on startMovie
  repeat with j = 4 to 6
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

